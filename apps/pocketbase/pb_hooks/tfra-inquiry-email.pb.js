onRecordAfterCreateSuccess((e) => {
  const recipient = 'tfss.rocketry@gmail.com';
  if (recipient) {
    const escape = (value) => String(value || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    try {
      $app.newMailClient().send(new MailerMessage({
        from: { name: 'TFRA Outreach', address: $app.settings().meta.senderAddress },
        to: [{ address: recipient }],
        subject: 'New TFRA outreach inquiry',
        html: '<h1>New outreach message</h1>' + ['name', 'email', 'organization', 'interest', 'message'].map((field) => '<p><strong>' + field + ':</strong><br/>' + escape(e.record.get(field)).replace(/\n/g, '<br/>') + '</p>').join(''),
      }));
    } catch (err) {
      $app.logger().error('TFRA inquiry email delivery failed', 'record', e.record.id, 'err', String(err));
    }
  }
  e.next();
}, 'inquiries');
