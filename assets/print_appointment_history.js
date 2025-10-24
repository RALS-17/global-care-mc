function printAppointmentHistory(appointments) {
    // Create a new window for printing
    const printWindow = window.open('', '_blank');
    if (!printWindow) {
        alert('Please allow pop-ups to print the appointment history.');
        return;
    }

    // Parse the appointments JSON string
    let appointmentData;
    try {
        appointmentData = JSON.parse(appointments);
    } catch (e) {
        printWindow.document.write('<h1>Error</h1><p>Invalid appointment data format.</p>');
        printWindow.document.close();
        return;
    }

    // Generate HTML content for printing
    const htmlContent = `
        <html>
        <head>
            <title>Appointment History - Global Care Medical Center</title>
            <style>
                body {
                    font-family: 'Poppins', Arial, sans-serif;
                    margin: 20px;
                    color: #1F2937;
                }
                h1 {
                    color: #1E40AF;
                    text-align: center;
                }
                table {
                    width: 100%;
                    border-collapse: collapse;
                    margin-top: 20px;
                }
                th, td {
                    border: 1px solid #E5E7EB;
                    padding: 12px;
                    text-align: left;
                }
                th {
                    background-color: #F8FAFC;
                    color: #1E40AF;
                    font-weight: 600;
                }
                tr:nth-child(even) {
                    background-color: #F9FAFB;
                }
                .avatar {
                    width: 40px;
                    height: 40px;
                    border-radius: 50%;
                }
                @media print {
                    .no-print {
                        display: none;
                    }
                }
            </style>
        </head>
        <body>
            <h1>Appointment History</h1>
            <table>
                <thead>
                    <tr>
                        <th>Doctor</th>
                        <th>Department</th>
                        <th>Type</th>
                        <th>Date</th>
                        <th>Status</th>
                        <th>Reason</th>
                    </tr>
                </thead>
                <tbody>
                    ${appointmentData.length === 0
                        ? '<tr><td colspan="6" style="text-align: center;">No appointment history available.</td></tr>'
                        : appointmentData.map(appointment => `
                            <tr>
                                <td>${appointment.doctor || 'Unknown'}</td>
                                <td>${appointment.department || 'Unknown'}</td>
                                <td>${appointment.type || 'N/A'}</td>
                                <td>${appointment.date || 'N/A'}</td>
                                <td>${appointment.status || 'N/A'}</td>
                                <td>${appointment.reason || 'N/A'}</td>
                            </tr>
                        `).join('')}
                </tbody>
            </table>
            <button class="no-print" onclick="window.print()">Print</button>
            <button class="no-print" onclick="window.close()">Close</button>
        </body>
        </html>
    `;

    // Write the HTML content to the print window
    printWindow.document.write(htmlContent);
    printWindow.document.close();

    // Auto-trigger print dialog after a short delay to ensure content is rendered
    setTimeout(() => {
        printWindow.focus();
        printWindow.print();
    }, 500);
}