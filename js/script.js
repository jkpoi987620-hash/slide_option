//모든 리소스가 로딩된 후에 실행
addEventListener("load", () => {
  const swiper = new Swiper(".mySwiper", {
    navigation: {
      nextEl: ".swiper-button-next",//다음 슬라이드로 이동하는 버튼
      prevEl: ".swiper-button-prev"//이전 슬라이드로 이동하는 버튼
    },
    pagination: {
      el: ".swiper-pagination",//페이지 네이션을 나타낼 요소
      type : "fraction" //페이지네이션의 타입을 프랙션으로 설정,현재 슬라이드 번호와 전체 슬라이드 수를 표시
    },
    direction: "horizontal", //스와이퍼 방향 설정(horizontal:수평,vertical:수직)
    loop : true, //무한루프 모드를 활성화
    spaceBetween: 0, //슬라이드 간의 간격
    slidesPerView: "auto", //화면에 표시할 슬라이드이 수
    grabCursor: true, //마우스를 올렸을때 커서를 "손모양"으로
    centeredSlides:true, //현재 슬라이드를 중앙에 위치시키며 ,슬라이드가 스크롤될때 중앙에 정렬을 유지
    speed: 1000, //슬라이드 전환속도
    effect: "coverflow", //슬라이드 전환 효과(coverflow:3d회전)
    coverflowEffect: {
      rotate: 50, //회전각도
      stretch: -100, //슬라이드를 -100px 만큼 줄여서 공간을 조정
      depth: 400, //깊이를 400로 설정하여 3d효과 강조
      modifier:1, //효과의 강도를 조정하는 값
      slideShadows: false,//그림자 효과 비활성화
    },
    autoplay: {
      delay: 1000, //지연시간
      disableOnInteraction: true, //사용자가 슬라이드를 조작하면 자동 재생이 중지 되도록 설정
    }
  })

  //.btnStart요소와 .btnStop요소를 선택
  const btnStart = document.querySelector(".btnStart")
  const btnStop = document.querySelector(".btnStop")

  //btnStart버튼을 클릭하면 자동 롤링 시작
  btnStart.addEventListener("click", () => {
    swiper.autoplay.start();
  });

  //btnStop버튼을 클릭하면 자동롤링이 정지
  btnStop.addEventListener("click", () => {
    swiper.autoplay.stop();
  });
})