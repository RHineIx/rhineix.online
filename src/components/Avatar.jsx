function Avatar(){
  return <div className="avatar-frame"
         onContextMenu={function(e){ e.preventDefault(); }}>
      <img className="avatar" src="/avatar.webp" alt="RHine's profile picture \u2014 a white horned mask with red drips on a black background" width="128" height="128" draggable={false} />
    </div>;
}


export default Avatar
