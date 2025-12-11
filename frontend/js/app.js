const API_URL = 'http://127.0.0.1:5000/api/attendance';

document.addEventListener('DOMContentLoaded', () => {
    loadAttendance();

    document.getElementById('attendanceForm').addEventListener('submit', async (e) => {
        e.preventDefault();

        const name = document.getElementById('name').value;
        const user_id = document.getElementById('user_id').value;
        const status = document.getElementById('status').value;
        const btn = e.target.querySelector('button');
        const msg = document.getElementById('statusMsg');

        try {
            btn.disabled = true;
            btn.textContent = 'Registering...';

            await axios.post(API_URL, {
                name,
                user_id,
                status
            });

            // Reset form
            document.getElementById('name').value = '';
            document.getElementById('user_id').value = '';

            // Show success
            msg.textContent = 'Registered successfully!';
            msg.className = 'text-center text-sm text-green-600';
            msg.classList.remove('hidden');
            setTimeout(() => msg.classList.add('hidden'), 3000);

            // Reload list
            loadAttendance();

        } catch (error) {
            console.error('Error:', error);
            msg.textContent = 'Failed to register. Server error.';
            msg.className = 'text-center text-sm text-red-600';
            msg.classList.remove('hidden');
        } finally {
            btn.disabled = false;
            btn.textContent = 'Register Attendance';
        }
    });
});

async function loadAttendance() {
    const listEl = document.getElementById('attendanceList');

    try {
        const response = await axios.get(API_URL);
        const data = response.data;

        if (data.length === 0) {
            listEl.innerHTML = '<div class="text-center text-gray-400 py-8">No records found.</div>';
            return;
        }

        // Sort by newest first
        const sortedData = data.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

        listEl.innerHTML = sortedData.map(item => {
            const date = new Date(item.timestamp).toLocaleString();
            let statusColor = 'bg-green-100 text-green-800';
            if (item.status === 'Late') statusColor = 'bg-yellow-100 text-yellow-800';
            if (item.status === 'Absent') statusColor = 'bg-red-100 text-red-800';
            if (item.status === 'Excused') statusColor = 'bg-blue-100 text-blue-800';

            return `
                <div class="p-3 bg-gray-50 rounded-lg border border-gray-200 hover:shadow-md transition-shadow">
                    <div class="flex justify-between items-start">
                        <div>
                            <p class="font-semibold text-gray-800">${item.name}</p>
                            <p class="text-xs text-gray-500">ID: ${item.user_id}</p>
                        </div>
                        <span class="px-2 py-1 rounded-full text-xs font-medium ${statusColor}">
                            ${item.status}
                        </span>
                    </div>
                    <div class="mt-2 text-right">
                        <span class="text-xs text-gray-400">${date}</span>
                    </div>
                </div>
            `;
        }).join('');

    } catch (error) {
        console.error('Error loading data:', error);
        listEl.innerHTML = '<div class="text-center text-red-400 py-8">Failed to load records. Ensure backend is running.</div>';
    }
}
