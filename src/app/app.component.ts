import { ChangeDetectionStrategy, Component, signal } from '@angular/core';

type ChatRole = 'assistant' | 'user';
interface ChatMessage { role: ChatRole; content: string; }

@Component({
  selector: 'tlb-root',
  standalone: true,
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.OnPush
})
export class AppComponent {
  readonly currentYear = new Date().getFullYear();
  readonly menuOpen = signal(false);
  readonly chatOpen = signal(false);
  readonly sending = signal(false);
  readonly chatInput = signal('');
  readonly messages = signal<ChatMessage[]>([
    { role: 'assistant', content: 'Hello! Welcome to Tos Leng Ball Football Club. How can I help? / សួស្តី! តើខ្ញុំអាចជួយអ្វីបានខ្លះ?' }
  ]);

  toggleMenu(): void { this.menuOpen.update(value => !value); }
  closeMenu(): void { this.menuOpen.set(false); }
  toggleChat(): void { this.chatOpen.update(value => !value); }
  closeChat(): void { this.chatOpen.set(false); }
  updateChatInput(event: Event): void { this.chatInput.set((event.target as HTMLInputElement).value); }

  async sendChat(event: Event): Promise<void> {
    event.preventDefault();
    const content = this.chatInput().trim();
    if (!content || this.sending()) return;
    const conversation = [...this.messages(), { role: 'user' as const, content }];
    this.messages.set(conversation);
    this.chatInput.set('');
    this.sending.set(true);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'content-type': 'application/json' },
        body: JSON.stringify({ messages: conversation.slice(-10) })
      });
      const data: { reply?: string } = await response.json();
      if (!response.ok || !data.reply) throw new Error('Chat service unavailable');
      this.messages.update(items => [...items, { role: 'assistant', content: data.reply! }]);
    } catch {
      this.messages.update(items => [...items, {
        role: 'assistant',
        content: 'The AI service is not connected yet. Please contact the club. / សេវា AI មិនទាន់ភ្ជាប់ទេ។'
      }]);
    } finally { this.sending.set(false); }
  }

  prepareContact(event: Event, name: string, email: string, message: string): void {
    event.preventDefault();
    const subject = encodeURIComponent('Message for Tos Leng Ball Football Club');
    const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
    window.location.href = `mailto:[ADD-CLUB-EMAIL]?subject=${subject}&body=${body}`;
  }
}