// feature.js
export function feature() {
  console.log('Feature loaded dynamically!');
}

// Create button and add event listener for dynamic import
const btn = document.createElement('button');
btn.innerText = 'Load Feature';
btn.onclick = () => {
  import('./feature.js').then(mod => mod.feature());
};
document.body.appendChild(btn);