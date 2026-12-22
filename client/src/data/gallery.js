// Shows every image in client/photos/ whose name starts with "gallery"
const CAPTIONS = {
  'gallery1.jpeg': '',
  'gallery2.jpeg': '',
  'gallery3.jpeg': '',
  'gallery4.jpeg': '',
  'gallery5.jpeg': '',
  'gallery6.jpeg': '',
};

const files = import.meta.glob('../../photos/gallery*.{jpg,jpeg,png,webp,JPG,JPEG,PNG}', {
  eager: true,
  query: '?url',
  import: 'default',
});

export const PHOTOS = Object.keys(files)
  .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
  .map((path) => {
    const file = path.split('/').pop();
    return { file, url: files[path], caption: CAPTIONS[file] || '' };
  });