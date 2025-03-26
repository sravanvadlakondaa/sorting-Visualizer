"use strict";

let isPaused = false;

const togglePause = () => {
    isPaused = !isPaused;
    const pauseButton = document.querySelector(".icon i");
    pauseButton.className = isPaused ? "fa fa-play" : "fa fa-pause";
};

class Helper {
    constructor(time, list = []) {
        this.time = parseInt(400 / time);
        this.list = list;
    }

    checkPause = async () => {
        while (isPaused) {
            await new Promise(resolve => setTimeout(resolve, 100));
        }
    }

    mark = async (index) => {
        await this.checkPause();
        this.list[index].classList.add("current");
    }

    markSpl = async (index) => {
        await this.checkPause();
        this.list[index].classList.add("min");
    }

    unmark = async (index) => {
        await this.checkPause();
        this.list[index].classList.remove("current", "min");
    }

    pause = async () => {
        await this.checkPause();
        return new Promise(resolve => {
            setTimeout(() => {
                resolve();
            }, this.time);
        });
    }

    compare = async (index1, index2) => {
        await this.checkPause();
        await this.pause();
        let value1 = Number(this.list[index1].style.height.replace("px", ""));
        let value2 = Number(this.list[index2].style.height.replace("px", ""));
        return value1 > value2;
    }

    swap = async (index1, index2) => {
        await this.checkPause();
        await this.pause();
        let height1 = this.list[index1].style.height;
        let height2 = this.list[index2].style.height;
        this.list[index1].style.height = height2;
        this.list[index2].style.height = height1;
    }
}

class sortAlgorithms {
    constructor(time) {
        this.list = document.querySelectorAll(".cell");
        this.size = this.list.length;
        this.time = time;
        this.help = new Helper(this.time, this.list);
    }

    BubbleSort = async () => {
        document.getElementById("timeComplexity").textContent = "O(n^2)";
        document.getElementById("spaceComplexity").textContent = "O(1)";
        for (let i = 0; i < this.size - 1; ++i) {
            for (let j = 0; j < this.size - i - 1; ++j) {
                await this.help.mark(j);
                await this.help.mark(j + 1);
                if (await this.help.compare(j, j + 1)) {
                    await this.help.swap(j, j + 1);
                }
                await this.help.unmark(j);
                await this.help.unmark(j + 1);
            }
            this.list[this.size - i - 1].classList.add("done");
        }
        this.list[0].classList.add("done");
    }

    InsertionSort = async () => {
        document.getElementById("timeComplexity").textContent = "O(n^2)";
        document.getElementById("spaceComplexity").textContent = "O(1)";
        for (let i = 0; i < this.size - 1; ++i) {
            let j = i;
            while (j >= 0 && await this.help.compare(j, j + 1)) {
                await this.help.mark(j);
                await this.help.mark(j + 1);
                await this.help.pause();
                await this.help.swap(j, j + 1);
                await this.help.unmark(j);
                await this.help.unmark(j + 1);
                j -= 1;
            }
        }
        for (let counter = 0; counter < this.size; ++counter) {
            this.list[counter].classList.add("done");
        }
    }

    SelectionSort = async () => {
        document.getElementById("timeComplexity").textContent = "O(n^2)";
        document.getElementById("spaceComplexity").textContent = "O(1)";
        for (let i = 0; i < this.size; ++i) {
            let minIndex = i;
            for (let j = i; j < this.size; ++j) {
                await this.help.markSpl(minIndex);
                await this.help.mark(j);
                if (await this.help.compare(minIndex, j)) {
                    await this.help.unmark(minIndex);
                    minIndex = j;
                }
                await this.help.unmark(j);
                await this.help.markSpl(minIndex);
            }
            await this.help.mark(minIndex);
            await this.help.mark(i);
            await this.help.pause();
            await this.help.swap(minIndex, i);
            await this.help.unmark(minIndex);
            this.list[i].classList.add("done");
        }
    }
}

const start = async () => {
    let algoValue = Number(document.getElementById("algo-menu").value);
    let speedValue = Number(document.getElementById("speed-menu").value);

    if (speedValue === 0) {
        speedValue = 1;
    }
    if (algoValue === 0) {
        alert("No Algorithm Selected");
        return;
    }

    let algorithm = new sortAlgorithms(speedValue);
    try {
        if (algoValue === 1) await algorithm.BubbleSort();
        if (algoValue === 2) await algorithm.SelectionSort();
        if (algoValue === 3) await algorithm.InsertionSort();
    } catch (error) {
        if (error.message === "Sorting stopped") {
            console.log("Sorting was stopped.");
        } else {
            throw error;
        }
    }
};

const RenderScreen = async () => {
    await RenderList();
};

const RenderList = async () => {
    let sizeValue = Number(document.getElementById("size-menu").value);
    await clearScreen();

    let list = await randomList(sizeValue);
    const arrayNode = document.querySelector(".array");
    for (const element of list) {
        const node = document.createElement("div");
        node.className = "cell";
        node.style.height = `${element}px`;
        arrayNode.appendChild(node);
    }
};

const randomList = async (Length) => {
    let list = [];
    let lowerBound = 10;
    let upperBound = 200;

    for (let counter = 0; counter < Length; ++counter) {
        let randomNumber = Math.floor(
            Math.random() * (upperBound - lowerBound + 1) + lowerBound
        );
        list.push(randomNumber);
    }
    return list;
};

const clearScreen = async () => {
    document.querySelector(".array").innerHTML = "";
};

document.querySelector(".icon").addEventListener("click", togglePause);
document.querySelector(".start").addEventListener("click", start);
document.getElementById("size-menu").addEventListener("change", RenderScreen);
document.getElementById("algo-menu").addEventListener("change", RenderScreen);

window.onload = RenderScreen;