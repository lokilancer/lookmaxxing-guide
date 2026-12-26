document.querySelectorAll('.card').forEach(card=>{
  card.addEventListener('mouseenter',()=>{
    card.animate(
      [{transform:'translateY(-4px) scale(1)'},{transform:'translateY(-6px) scale(1.02)'},{transform:'translateY(-4px) scale(1)'}],
      {duration:400,easing:'ease-out'}
    );
  });
});
