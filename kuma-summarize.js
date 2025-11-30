let avg = document.createElement('span')

function get_all() {
    let monitors = document.querySelectorAll('.mb-4 .monitor-list');
    let values = []; // store all numeric values here

    monitors.forEach(element => {
        element.querySelectorAll('.info').forEach(info => {
            info.querySelectorAll('span').forEach(text => {
                if (text.innerText !== "") {
                    let t = parseFloat(text.innerText.replace('%', '')); // convert to number
                    if (!isNaN(t)) values.push(t); // add to array
                }
            });
        });
    });

    if (values.length > 0) {
        let sum = values.reduce((acc, val) => acc + val, 0);
        let average = sum / values.length;
        //console.log("Average uptime:", average.toFixed(2) + "%");
        let overall = document.querySelectorAll('.overall-status div');
        overall.forEach(e => {
            if (document.querySelector('.custom-average')) {
                avg.innerText = ` (${average.toFixed(2)}%)`
            } else {
                avg.classList.add('custom-average');
                avg.innerText = ` (${average.toFixed(2)}%)`
                e.appendChild(avg);
            }
        })

        return average;
    } else {
        //console.log("No values found.");
        return 0;
    }
}

setInterval(() => {
    get_all();
}, 1000)
