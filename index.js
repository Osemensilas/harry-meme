const memes_img = document.querySelectorAll(".meme");
const memes_large_container = document.querySelector(".larger-img-container");
const large_imgs = document.querySelectorAll(".large-img-content");
const img_names = document.querySelectorAll(".img-container-name p");
const cancel = document.querySelector(".cancel-container");

let active_large = large_imgs[0];

for (let i = 0; i < memes_img.length; i++) {
    let meme_img = memes_img[i];

    meme_img.addEventListener("click", function() {
        memes_large_container.classList.add("active");

        if (meme_img == memes_img[0]) {
            let pos = 0;

            large_imgs[0].classList.add("active");
            large_imgs[1].classList.remove("active");
            large_imgs[2].classList.remove("active");
            large_imgs[3].classList.remove("active");

            img_names[0].classList.add("active");
            img_names[1].classList.remove("active");
            img_names[2].classList.remove("active");
            img_names[3].classList.remove("active");
        } else if (meme_img == memes_img[1]) {
            let pos = 1;

            large_imgs[0].classList.remove("active");
            large_imgs[1].classList.add("active");
            large_imgs[2].classList.remove("active");
            large_imgs[3].classList.remove("active");

            img_names[0].classList.remove("active");
            img_names[1].classList.add("active");
            img_names[2].classList.remove("active");
            img_names[3].classList.remove("active");

            let active_large = large_imgs[1];
        } else if (meme_img == memes_img[2]) {
            let pos = 2;

            large_imgs[0].classList.remove("active");
            large_imgs[1].classList.remove("active");
            large_imgs[2].classList.add("active");
            large_imgs[3].classList.remove("active");

            img_names[0].classList.remove("active");
            img_names[1].classList.remove("active");
            img_names[2].classList.add("active");
            img_names[3].classList.remove("active");

            let active_large = large_imgs[2];
        } else {
            let pos = 3;

            large_imgs[0].classList.remove("active");
            large_imgs[1].classList.remove("active");
            large_imgs[2].classList.remove("active");
            large_imgs[3].classList.add("active");

            img_names[0].classList.remove("active");
            img_names[1].classList.remove("active");
            img_names[2].classList.remove("active");
            img_names[3].classList.add("active");
        }
    });
}

cancel.addEventListener("click", function() {
    memes_large_container.classList.remove("active");

    for (let i = 0; i < large_imgs.length; i++) {
        let large_img = large_imgs[i];

        large_img.classList.remove("active");
    }
});