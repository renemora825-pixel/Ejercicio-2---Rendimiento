// Datos JSON
const alumnos = [
    { nombre: "Juan", nota: 7 },
    { nombre: "Ana", nota: 9 },
    { nombre: "Pedro", nota: 6 },
    { nombre: "Maria", nota: 8 },
    { nombre: "Luis", nota: 5 }
];

// Procesamiento de datos
const promedio = alumnos.reduce((sum, a) => sum + a.nota, 0) / alumnos.length;
const mejorAlumno = alumnos.reduce((max, a) => a.nota > max.nota ? a : max);
const peorAlumno = alumnos.reduce((min, a) => a.nota < min.nota ? a : min);

// Renderizar en el DOM
document.addEventListener('DOMContentLoaded', () => {
    // Lista de alumnos
    const ul = document.getElementById('alumnos-list');
    alumnos.forEach(alumno => {
        const li = document.createElement('li');
        li.textContent = `${alumno.nombre}: ${alumno.nota}`;
        ul.appendChild(li);
    });

    // Estadísticas
    document.getElementById('promedio').textContent = `Promedio: ${promedio.toFixed(2)}`;
    document.getElementById('mejor-alumno').textContent = `Mejor alumno: ${mejorAlumno.nombre} (${mejorAlumno.nota})`;
    document.getElementById('peor-alumno').textContent = `Peor alumno: ${peorAlumno.nombre} (${peorAlumno.nota})`;

    // Gráfico
    const barrasDiv = document.getElementById('barras');
    const maxNota = 10; // Asumiendo notas de 0-10
    alumnos.forEach(alumno => {
        const container = document.createElement('div');
        container.style.display = 'flex';
        container.style.flexDirection = 'column';
        container.style.alignItems = 'center';
        container.style.margin = '0 10px';

        const barra = document.createElement('div');
        barra.className = 'barra';
        const heightPx = (alumno.nota / maxNota) * 200; // 200px max height
        barra.style.height = `${heightPx}px`;
        container.appendChild(barra);

        const percentLabel = document.createElement('span');
        percentLabel.textContent = `${Math.round((alumno.nota / maxNota) * 100)}%`;
        percentLabel.style.marginBottom = '5px';
        percentLabel.style.fontSize = '0.8em';
        percentLabel.style.color = '#1565c0';
        percentLabel.style.fontWeight = 'bold';
        container.insertBefore(percentLabel, barra);

        const label = document.createElement('span');
        label.textContent = alumno.nombre;
        label.style.marginTop = '5px';
        label.style.fontSize = '0.9em';
        label.style.color = '#1565c0';
        container.appendChild(label);

        barrasDiv.appendChild(container);
    });

    // Generar PDF
    document.getElementById('generar-pdf').addEventListener('click', () => {
        html2canvas(document.getElementById('dashboard')).then(canvas => {
            const imgData = canvas.toDataURL('image/png');
            const pdf = new jspdf.jsPDF();
            const imgWidth = 210; // A4 width in mm
            const pageHeight = 295; // A4 height in mm
            const imgHeight = canvas.height * imgWidth / canvas.width;
            let heightLeft = imgHeight;

            let position = 0;

            pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
            heightLeft -= pageHeight;

            while (heightLeft >= 0) {
                position = heightLeft - imgHeight;
                pdf.addPage();
                pdf.addImage(imgData, 'PNG', 0, position, imgWidth, imgHeight);
                heightLeft -= pageHeight;
            }

            pdf.save('dashboard.pdf');
        });
    });
});