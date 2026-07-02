const getEnvironment = () => {
  const host = window.location.hostname;

  if (host === 'localhost' || host === '127.0.0.1' || host === '192.168.100.106') {
    return 'http://'+host+'/amakela';
  } else {
    return 'https://'+host;
  }
};

const ENV = getEnvironment();

$(document).ready(function () {
  var altomenuhab1 = 19;
  var altosobre1 = 21;
  paddingmenuhamb2 = (63 - altomenuhab1) / 2;
  paddingsobre2 = (63 - altosobre1) / 2;
  $(".menu-hamb2").css("padding-top", paddingmenuhamb2);
  $(".mail-top2").css("padding-top", paddingsobre2);

  resizeImage();
});

/* Preloader */
$.html5Loader({
  filesToLoad: ENV + "/files.json",
  //filesToLoad: "https://amakelalodge.com/files.json",
  //filesToLoad: "http://localhost/amakela/files.json",
  //filesToLoad:'http://192.168.100.16/amakela/files.json',
  onComplete: function () {
    $("#html5Loader").fadeOut("slow");
  },
  onUpdate: function (percentage) {
    cadena = percentage + "%";
    valor = percentage / 100;

    $(".logo-carga2").css("opacity", valor);
  },
});

/* Fin preloader */

$(window).on("resize", function () {
  resizeImage();
});

function resizeImage() {
  $("#menuhanb2").click(function () {
    $(".menursponsive2-cont").stop().slideToggle();
  });
}
