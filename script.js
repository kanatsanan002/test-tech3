//คำสารภาพไม่ได้ใช่chatgptช่วยเขียนนะคะแต่ใช้github copilot ช่วยเขียนที่อยู่ในvscode
//แค่search google แต่อยากมีประสบการณ์การทำงานจริงๆ เป็นเด็กฝึกงานก็ได้ค่ะ ไม่รับเงินเดือนก็ได้ค่ะ ขอแค่มีประสบการณ์การทำงานจริงๆ

let barChartInstance = null;
let pieChartInstance = null;

window.addEventListener('DOMContentLoaded', function() {
    fetch('https://www.trcloud.co/test/api.php')
        .then(response => response.json())
        .then(data => {
            const labels = data.map(item => item.City);
            const values = data.map(item => Number(item.Population));

            if (barChartInstance) barChartInstance.destroy();
            if (pieChartInstance) pieChartInstance.destroy();

            barChartInstance = new Chart(document.getElementById('barChart').getContext('2d'), {
                type: 'bar',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Population',
                        data: values,
                        backgroundColor: 'rgba(54, 162, 235, 0.5)'
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });

            pieChartInstance = new Chart(document.getElementById('pieChart').getContext('2d'), {
                type: 'pie',
                data: {
                    labels: labels,
                    datasets: [{
                        label: 'Population',
                        data: values,
                        backgroundColor: [
                            'rgba(255, 99, 132, 0.5)',
                            'rgba(54, 162, 235, 0.5)',
                            'rgba(255, 206, 86, 0.5)',
                            'rgba(75, 192, 192, 0.5)',
                            'rgba(153, 102, 255, 0.5)',
                            'rgba(255, 159, 64, 0.5)',
                            'rgba(255, 205, 86, 0.5)',
                            'rgba(201, 203, 207, 0.5)',
                            'rgba(75, 192, 192, 0.5)',
                            'rgba(54, 162, 235, 0.5)'
                        ]
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: false
                }
            });
        })
        .catch(error => {
            alert('เกิดข้อผิดพลาดในการโหลดข้อมูล');
            console.error(error);
        });
});