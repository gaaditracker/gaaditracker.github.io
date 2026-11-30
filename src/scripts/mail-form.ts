/**
 * Turn a form into a pre-filled email. On submit the visitor's email app opens,
 * addressed to the form's data-email, with each field written as "Label: value".
 * No server or third party is involved.
 */
type Options = {
  subject: string;
  intro: string;
  invalid: string; // shown when a required field is empty
  opened: string; // shown after the email app is asked to open
};

export function mailForm(form: HTMLFormElement, status: HTMLElement, o: Options) {
  const show = (ok: boolean, msg: string) => {
    status.className = `rounded-xl p-4 font-semibold ${ok ? 'bg-[#e7f6ec] text-[#14532d]' : 'bg-[#fde8e8] text-[#7f1d1d]'}`;
    status.textContent = msg;
  };
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) {
      show(false, o.invalid);
      form.querySelector<HTMLElement>(':invalid')?.focus();
      return;
    }
    const lines: string[] = [];
    form.querySelectorAll<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>('input[name], select[name], textarea[name]').forEach((el) => {
      if (el.type === 'hidden') return;
      const label = (el.id && form.querySelector(`label[for="${el.id}"]`)?.firstChild?.textContent?.trim()) || el.name;
      const value = el.value.trim() || '-';
      lines.push(el.tagName === 'TEXTAREA' ? `${label}:\n${value}` : `${label}: ${value}`);
    });
    const body = [o.intro, '', ...lines].join('\n');
    window.location.href = `mailto:${form.dataset.email}?subject=${encodeURIComponent(o.subject)}&body=${encodeURIComponent(body)}`;
    show(true, o.opened);
  });
}
