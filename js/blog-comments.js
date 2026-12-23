const container = document.querySelector('#waline');
if (container) {
  try {
    const { init } = await import(container.dataset.client);
    init({
      el: container,
      serverURL: container.dataset.server,
      path: window.location.pathname.replace(/index\.html$/, ''),
      lang: 'zh-CN',
      login: 'enable',
      meta: ['nick', 'mail'],
      requiredMeta: ['nick'],
      locale: {
        placeholder: '写下你的想法，审核通过后公开显示。'
      },
      dark: 'auto',
      comment: true,
      noRss: true,
      imageUploader: false,
      search: false,
      emoji: false,
      highlighter: false,
      texRenderer: false
    });
  } catch (error) {
    container.textContent = '评论暂时无法加载，请稍后刷新重试。';
    console.error('Waline', error);
  }
}
