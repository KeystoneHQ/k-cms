const { NotionPage } = require('@codeharbor/docu-notion/dist/NotionPage');

const multicoinPageId = '1ce1e727-f66e-8023-bfb9-e51f03074784';
const getContentInfo = NotionPage.prototype.getContentInfo;

// Inspect the same paginated blocks the importer is about to classify.
NotionPage.prototype.getContentInfo = function (blocks) {
  if (this.pageId === multicoinPageId) {
    console.log(`[Multicoin source] page=${this.pageId} blocks=${blocks.length}`);
    for (const [index, block] of blocks.entries()) {
      const source = block[block.type];
      console.log('[Multicoin source]', JSON.stringify({
        position: index + 1,
        id: block.id,
        type: block.type,
        countsAsContent: block.type === 'paragraph' && source.rich_text.length > 0,
        source,
      }));
    }
  }
  return getContentInfo.call(this, blocks);
};

require('@codeharbor/docu-notion');
