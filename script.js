// Basic jQuery: highlight the current page link in the navigation bar
if (window.jQuery) {
  $(document).ready(function () {
    var page = window.location.pathname.split("/").pop() || "index.html";
    $(".menu a").removeClass("active");
    $('.menu a[href="' + page + '"]').addClass("active");
  });
}
