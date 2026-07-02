$(document).ready(function () {
  // ESTABLEECE PADInG DE ICONOS
  var altologotexto = $(".logo-texto").height();
  var altomenuhab1 = 19;
  var altosobre1 = 21;
  paddingmenuhamb1 = (altologotexto - altomenuhab1) / 2;
  paddingsobre1 = (altologotexto - altosobre1) / 2;
  $(".menu-hamb").css("paddingTop", paddingmenuhamb1);
  $(".mail-top").css("padding-top", paddingsobre1);

  var altologoreducido = $(".logo-reducido").height();
  paddingmenuhamb2 = (altologoreducido - altomenuhab1) / 2;
  paddingsobre2 = (altologoreducido - altosobre1) / 2;
  $(".menu-hamb2").css("padding-top", paddingmenuhamb2);
  $(".mail-top2").css("padding-top", paddingsobre2);

  resizeImage();
});

/* Preloader */
$.html5Loader({
  filesToLoad: "https://amakelalodge.com/files.json",
  //filesToLoad: "http://localhost/amakela/files.json",
  //filesToLoad:'http://192.168.100.16/amakela/files.json',
  onComplete: function () {
    $("#html5Loader").fadeOut("slow");
  },
  onUpdate: function (percentage) {
    cadena = percentage + "%";
    valor = percentage / 100;
    //$(".fill").css("width",cadena)
    //$(".texto-carga").html(cadena);
    //console.log(percentage );
    $(".logo-carga2").css("opacity", valor);
  },
});

/* Fin preloader */

$(window).on("resize", function () {
  resizeImage();
});

function resizeImage() {
  var menu1 = 0;
  var menu2 = 0;

  $("#menuhanb1").click(function () {
    if (menu1 == 0) {
      $(".menursponsive1-cont").stop().slideDown();
      menu1 = 1;
    } else {
      $(".menursponsive1-cont").slideUp();
      menu1 = 0;
    }
  });

  $("#menuhanb2").click(function () {
    if (menu2 == 0) {
      $(".menursponsive2-cont").stop().slideDown();
      menu2 = 1;
    } else {
      $(".menursponsive2-cont").slideUp();
      menu2 = 0;
    }
  });

  var anchopantalla = $(window).width();

  var controller = new ScrollMagic.Controller({
    globalSceneOptions: {
      triggerHook: "onCenter",
    },
  });

  var controller2 = new ScrollMagic.Controller({
    globalSceneOptions: {
      triggerHook: "onCenter",
    },
  });

  new ScrollMagic.Scene({ triggerElement: ".seccion2" })
    
    //.addIndicators()
    .addTo(controller2)
    .on("enter", function (e) {
      $("#top2").animate({top: "0px",},100,"linear");
      if (menu1 == 1) {
        $(".menursponsive1-cont").slideUp();
        menu1 = 0;
      }
    }).on("leave", function (e) {
      $("#top2").animate({top: "-250px",},100,"linear");
      if (menu2 == 1) {
        $(".menursponsive2-cont").slideUp();
        menu2 = 0;
      }
    });

 /* var tween1 = TweenMax.fromTo("#top2", 0.5, { top: -250 }, { top: 0 });

  new ScrollMagic.Scene({ triggerElement: ".seccion2", duration: 200 })
    .setTween(tween1)
    //.addIndicators()
    .addTo(controller)
    .on("enter", function (e) {
      if (menu1 == 1) {
        $(".menursponsive1-cont").stop().slideUp();
        menu1 = 0;
      }
    });*/

    

  //ANIMIACION THE LODGE
  var estateseccion2 = 0;
  var altoseccion2 = $(".seccion2").outerHeight();
  var proporcionseccion2 = anchopantalla / altoseccion2;

  if (proporcionseccion2 >= 2.5) {
    $(".seccion2").addClass("imgthelodge-h");
  } else {
    $(".seccion2").addClass("imgthelodge-v");
  }

  var scene = new ScrollMagic.Scene({
    triggerElement: ".thelodge1",
    duration: 200,
  })
    .addTo(controller)
    //.addIndicators() // add indicators (requires plugin)
    .on("enter", function (e) {
      if (estateseccion2 == 0 && proporcionseccion2 >= 2.5) {
        $(".seccion2").addClass("imgthelodge-h-anim");
        estateseccion2 = 1;
      } else if (estateseccion2 == 0 && proporcionseccion2 < 2.5) {
        $(".seccion2").addClass("imgthelodge-v-anim");
        estateseccion2 = 1;
      }
    });
  //END ANIMIACION THE LODGE

  //ANIMIACION DOS FOTOS
  var estateseccionimag1 = 0;
  var estateseccionimag2 = 0;
  var anchoimagen1 = $(".imag1").width();
  var altoimagen1 = $(".imag1").height();
  var propimagen1 = anchoimagen1 / altoimagen1;

  var anchoimagen2 = $(".imag2").width();
  var altoimagen2 = $(".imag2").height();
  var propimagen2 = anchoimagen2 / altoimagen2;

  if (propimagen1 >= 1.99) {
    $(".imag1").addClass("imag12-h");
  } else {
    $(".imag1").addClass("imag12-v");
  }

  if (propimagen2 >= 1.05) {
    $(".imag2").addClass("imag12-h");
  } else {
    $(".imag2").addClass("imag12-v");
  }

  var scene = new ScrollMagic.Scene({
    triggerElement: ".seccion32",
    duration: 200,
  })
    .addTo(controller)
    //.addIndicators() // add indicators (requires plugin)
    .on("enter", function (e) {
      if (estateseccionimag1 == 0 && propimagen1 >= 1.99) {
        $(".imag1").addClass("imag12-h-anim");
        estateseccionimag1 = 1;
      } else if (estateseccionimag1 == 0 && propimagen1 < 1.99) {
        $(".imag1").addClass("imag12-v-anim");
        estateseccionimag1 = 1;
      }

      if (estateseccionimag2 == 0 && propimagen2 >= 1.05) {
        $(".imag2").addClass("imag12-h-anim");
        estateseccionimag2 = 1;
      } else if (estateseccionimag2 == 0 && propimagen2 < 1.05) {
        $(".imag2").addClass("imag12-v-anim");
        estateseccionimag2 = 1;
      }
    });
  // FIN ANIMIACION DOS FOTOS

  //ANIMIACION WHY  HUNT WHITH US
  var estateseccion5 = 0;
  var altoseccion5 = $(".seccion5").outerHeight();
  var proporcionseccion5 = anchopantalla / altoseccion5;

  if (proporcionseccion5 >= 2.3) {
    $(".seccion5").addClass("imgthewhwu-h");
  } else {
    $(".seccion5").addClass("imgthewhwu-v");
  }
  var scene = new ScrollMagic.Scene({
    triggerElement: ".seccion5",
    duration: 200,
  })
    .addTo(controller)
    //.addIndicators() // add indicators (requires plugin)
    .on("enter", function (e) {
      if (estateseccion5 == 0 && proporcionseccion5 >= 2.3) {
        $(".seccion5").addClass("imgthewhwu-h-anim");
        estateseccion5 = 1;
      } else if (estateseccion5 == 0 && proporcionseccion5 < 2.3) {
        $(".seccion5").addClass("imgthewhwu-v-anim");
        estateseccion5 = 1;
      }
    });
  //END ANIMIACION WHY HUNT WHITH US

  //ANIMIACION SMALL GAME
  var estatesmallgame = 0;
  var anchosmallgame = $(".img-smal-game").width();
  var altosmallgame = $(".img-smal-game").outerHeight();
  var proporcionsmallgame = anchosmallgame / altosmallgame;

  if (proporcionsmallgame >= 1.52) {
    $(".img-smal-game").addClass("img-smal-game-h");
  } else {
    $(".img-smal-game").addClass("img-smal-game-v");
  }

  var scene = new ScrollMagic.Scene({
    triggerElement: ".seccion6",
    duration: 200,
  })
    .addTo(controller)
    //.addIndicators() // add indicators (requires plugin)
    .on("enter", function (e) {
      if (estatesmallgame == 0 && proporcionsmallgame >= 1.52) {
        $(".img-smal-game").addClass("img-smal-game-h-anim");
        estatesmallgame = 1;
      } else if (estatesmallgame == 0 && proporcionsmallgame < 1.52) {
        $(".img-smal-game").addClass("img-smal-game-v-anim");
        estatesmallgame = 1;
      }
    });
  //FIN ANIMACIÓN SMALL GAME

  //ANIMIACION BIG GAME
  var estatebiggame = 0;
  var anchobiggame = $(".img-big-game").width();
  var altobiggame = $(".img-big-game").outerHeight();
  var proporcionbiggame = anchobiggame / altobiggame;

  if (proporcionbiggame >= 1.52) {
    $(".img-big-game").addClass("img-big-game-h");
  } else {
    $(".img-big-game").addClass("img-big-game-v");
  }

  var scene = new ScrollMagic.Scene({
    triggerElement: ".seccion7",
    duration: 200,
  })
    .addTo(controller)
    //.addIndicators() // add indicators (requires plugin)
    .on("enter", function (e) {
      if (estatebiggame == 0 && proporcionbiggame >= 1.52) {
        $(".img-big-game").addClass("img-big-game-h-anim");
        estatebiggame = 1;
      } else if (estatebiggame == 0 && proporcionbiggame < 1.52) {
        $(".img-big-game").addClass("img-big-game-v-anim");
        estatebiggame = 1;
      }
    });
  //FIN ANIMIACION BIG GAME
  //ANIMIACION CONCIERGE
  var estateseccion9 = 0;
  var altoseccion9 = $(".seccion9").outerHeight();
  var proporcionseccion9 = anchopantalla / altoseccion9;

  if (proporcionseccion9 >= 1.85) {
    $(".seccion9").addClass("imgconcierge-h");
  } else {
    $(".seccion9").addClass("imgconcierge-v");
  }

  var scene = new ScrollMagic.Scene({
    triggerElement: ".seccion9",
    duration: 200,
  })
    .addTo(controller)
    //.addIndicators() // add indicators (requires plugin)
    .on("enter", function (e) {
      if (estateseccion9 == 0 && proporcionseccion9 >= 1.85) {
        $(".seccion9").addClass("imgconcierge-h-anim");
        estateseccion9 = 1;
      } else if (estateseccion9 == 0 && proporcionseccion9 < 1.85) {
        $(".seccion9").addClass("imgconcierge-v-anim");
        estateseccion9 = 1;
      }
    });
  //FIN ANIMIACION CONCIERGE
}

//-------------------------------------------------------------------------------------
