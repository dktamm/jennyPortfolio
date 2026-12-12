
const previewLabels={all:'All work',movement:'Technical design',athleisure:'Athleisure',lifestyle:'Lifestyle athleisure',everyday:'Bags',intimates:'Intimates'};
const requestedCategory=new URLSearchParams(location.search).get('category');
const showProjects=Object.hasOwn(previewLabels,requestedCategory);
document.querySelector('#category-overview').hidden=showProjects;
document.querySelector('.editorial-intro').hidden=showProjects;
document.querySelector('#preview-work').hidden=!showProjects;
window.updatePreviewCategory=function(cat){document.querySelector('#category-title').textContent=previewLabels[cat];};
const previewGrid=document.querySelector('#projects');
window.portfolioProjects.forEach(p=>{
 const card=document.createElement('a');card.href=p.href;card.className='project';card.dataset.category=Array.from(new Set([...(p.categories||[p.category]),...(p.category==='athleisure'?['movement']:[])])).join(' ');
 const photo=document.createElement('div');photo.className='photo';const image=document.createElement('img');image.src=p.image;image.alt=p.alt;image.loading='lazy';photo.append(image);
 const heading=document.createElement('h2');heading.textContent=p.title;const label=document.createElement('p');label.textContent=p.label;
 card.append(photo,heading,label);previewGrid.append(card);
});
