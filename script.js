function calculate() {

    const distance = parseFloat(document.getElementById("distance").value);
    const time = parseFloat(document.getElementById("time").value);
    const speed = parseFloat(document.getElementById("speed").value);
    const discount = parseFloat(document.getElementById("discount").value);

    if (isNaN(distance) || isNaN(time) || isNaN(speed)) {
        alert("모든 값을 입력해주세요.");
        return;
    }

    // 지도 기준
    const distancePrice = distance * 800 + time * 30;
    const minutePrice = time * 180;

    const distanceDiscount = distancePrice * (1 - discount / 100);
    const minuteDiscount = minutePrice * (1 - discount / 100);

    // 실제 예상시간
    const realTime = (distance / speed) * 60;

    const realDistancePrice = distance * 800 + realTime * 30;
    const realMinutePrice = realTime * 180;

    const realDistanceDiscount = realDistancePrice * (1 - discount / 100);
    const realMinuteDiscount = realMinutePrice * (1 - discount / 100);

    // 추천
    let recommend = "";

    if (realDistanceDiscount < realMinuteDiscount) {
        recommend = "🚲 거리우선 요금 추천";
    } else {
        recommend = "⏱️ 분당 요금 추천";
    }

    document.getElementById("result").innerHTML = `
<h2>📍 지도 기준</h2>

거리우선 : ${Math.round(distancePrice).toLocaleString()}원
<br>
할인 후 : <b>${Math.round(distanceDiscount).toLocaleString()}원</b>

<br><br>

분당 : ${Math.round(minutePrice).toLocaleString()}원
<br>
할인 후 : <b>${Math.round(minuteDiscount).toLocaleString()}원</b>

<hr>

<h2>🚴 실제 예상</h2>

예상 시간 : <b>${Math.round(realTime)}분</b>

<br><br>

거리우선 : ${Math.round(realDistancePrice).toLocaleString()}원
<br>
할인 후 : <b>${Math.round(realDistanceDiscount).toLocaleString()}원</b>

<br><br>

분당 : ${Math.round(realMinutePrice).toLocaleString()}원
<br>
할인 후 : <b>${Math.round(realMinuteDiscount).toLocaleString()}원</b>

<hr>

<h2>${recommend}</h2>
`;
}