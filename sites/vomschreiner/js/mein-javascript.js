jQuery(function($) {
  if($("#cIMAGE ul li").length > 1) {
    $("#cIMAGE ul").innerfade({
      speed: 2000,
      timeout: 4000,
      containerheight: '283px'
    });
  }
});