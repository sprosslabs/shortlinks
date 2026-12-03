// The shortlinks served on go.spross.dev. Changed by PR; a merge deploys.
// Printed postcards point at these codes, so never remove or rename one that
// went to print.
const FILLOUT_SALES_FORM = 'https://form.fillout.com/t/vPKjEuRee9us';

function postcard(campaign) {
  return `${FILLOUT_SALES_FORM}?campaign=${campaign}&utm_source=postkarte&utm_medium=print&utm_campaign=${campaign}`;
}

/** @type {Record<string, { destination: string, stripQueryParams?: boolean }>} */
export const links = {
  suedfrankreich: { destination: postcard('suedfrankreich') },
  finnland: { destination: postcard('finnland') },
  mallorca: { destination: postcard('mallorca') },
  portugal: { destination: postcard('portugal') },
  spanien: { destination: postcard('spanien') },
  schweden: { destination: postcard('schweden') }
};
