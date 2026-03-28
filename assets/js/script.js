// aos
AOS.init()

// music
var tempMusic = ''
var music = document.querySelector('.music')
if (tempMusic) {
    music.src = tempMusic
}

// door mulai
function mulai() {
    window.scrollTo(0, 0);

    var soundDoor = document.querySelector('.sound-door');
    if (soundDoor) soundDoor.play();

    var doors = document.querySelectorAll('.door');
    doors.forEach(function (door, index) {
        var direction = (index === 0) ? -1 : 1;
        door.style.transform = 'rotateY(' + (100 * direction) + 'deg)';
    });

    var doorSection = document.querySelector('.doors');
    var headings = document.querySelectorAll('.heading-door'); // Ambil tulisan H1

    setTimeout(function () {
        if (music) music.play();
        doorSection.style.transform = 'scale(6)';
        
        headings.forEach(h => h.style.opacity = '0');
        headings.forEach(h => h.style.transition = 'opacity 0.5s ease');
    }, 600);

    setTimeout(function () {
        document.getElementById('door-section').style.display = 'none';
        
        document.body.classList.remove('overflow-hidden');
        document.body.classList.add('transition');
        
        document.getElementById('content-section').style.display = 'block';
    }, 2000);
}

// button music
var isPlaying = true

function toggleMusic (event) {
event.preventDefault()

const musicButton = document.getElementById('music-button')

if (isPlaying) {
musicButton.innerHTML = '<i class="fas fa-fw fa-pause"></i>'
musicButton.classList.remove('rotate')
musicButton.style.transform = 'translateY(0)'
music.pause()

} else {
musicButton.innerHTML = '<i class="fas fa-fw fa-compact-disc"></i>'
musicButton.classList.add('rotate')
music.play()
}

isPlaying = !isPlaying
}

var countdownDate = new Date("Apr 04, 2026 10:00:00").getTime()

var x = setInterval(function () {  
    var now = new Date().getTime()

var distance = countdownDate - now

var days = Math.floor(distance / (1000 * 60 * 60 * 24))
var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60))
var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60))
var seconds = Math.floor((distance % (1000 * 60)) /1000)

document.getElementById('countdown-birthday').innerHTML=`
            <div class="col-lg-1 col-3"><div class="text-center p-2 rounded text-light"><h5>${days}</h5>Hari</div></div>
            <div class="col-lg-1 col-3"><div class="text-center p-2 rounded text-light"><h5>${hours}</h5>Jam</div></div>
            <div class="col-lg-1 col-3"><div class="text-center p-2 rounded text-light"><h5>${minutes}</h5>Menit</div></div>
            <div class="col-lg-1 col-3"><div class="text-center p-2 rounded text-light"><h5>${seconds}</h5>Detik</div></div>
`

if (distance < 0) {
    clearInterval(x)
    document.getElementById('countdown-birthday').innerHTML = "<span class 'text-center p-3 rounded text-light m-2><h2>Sudah dimulai</h2></span>"
}
}, 1000)

// copy text
function copyText(el)
{
    var content = jQuery(el).siblings('div.card-container').find('div.card-number').text().trim()

    var temp = document.createElement("textarea")

    document.body.appendChild(temp)

    temp.value = content.replace(/\s+/g, '')
    temp.select()

    document.execCommand("copy")

    document.body.removeChild(temp)

    jQuery(el).text('Berhasil di Copy')

    setTimeout(function () {
        jQuery(el).html(`<i class="fas fa-fw fa-regular fa-copy"></i> Copy`)
    })
}

// rsvp
window.addEventListener("load", function() {
    const form = document.getElementById('rsvp-form');
    form.addEventListener("submit", function(e) {
        e.preventDefault();

        const status = document.getElementById('status').value
        const nama = document.getElementById('nama').value.trim()

        if (nama === "") {
            Swal.fire({
                icon: "error",
                text: "Nama harus diisi!"
            })
            return;
        }

        if (status == "0") {
             Swal.fire({
                icon: "error",
                text: "Pilih salah satu status terlebih dahulu!"
            })
            return;
        }

        const data = new FormData(form);
        const action = e.target.action;
        const input = form.querySelectorAll('input, select, button')
        input.forEach(input => {
            input.disabled = true
        })

        fetch(action, {
            method: 'POST',
            body: data,
        })
        .then(() => {
            Swal.fire({
                icon: "success",
                text: "Konfirmasi kehadiran Anda berhasil terkirim"
            })
        })
        .catch((error) => {
             Swal.fire({
                icon: "error",
                text: error
            })
        })
        .finally(() => {
            input.forEach(input => {
                input.disabled = false
            })
        })
    })
})

// undian
document.addEventListener("DOMContentLoaded", function () {

  const tombolUndian = document.getElementById("btn-undian");
  const nomorUndian = document.getElementById("nomor-undian");

  if (!tombolUndian) return;

  tombolUndian.addEventListener("click", function () {

    const nomor = Math.floor(Math.random() * 100) + 1;

    nomorUndian.textContent = nomor;

  });

});