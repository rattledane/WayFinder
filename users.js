document.addEventListener('DOMContentLoaded', () => {
    const usersList = document.getElementById('usersList');
    const addAdminModal = document.getElementById('addAdminModal');
    const addAdminBtn = document.getElementById('addAdminBtn');
    const addAdminForm = document.getElementById('addAdminForm');

    // Function to fetch and display admins
    const fetchAdmins = async () => {
        try {
            const response = await fetch('backend/get_admins.php');
            const result = await response.json();
            
            if (result.status === 'success') {
                renderAdmins(result.data);
            } else {
                console.error('Failed to fetch admins:', result.message);
            }
        } catch (error) {
            console.error('Error fetching admins:', error);
        }
    };

    // Function to render admins in the list
    const renderAdmins = (admins) => {
        usersList.innerHTML = '';
        admins.forEach(admin => {
            const initials = admin.username.substring(0, 1).toUpperCase();
            const userCard = `
                <div class="p-4 bg-surface-container rounded-xl w-full max-w-sm flex items-center gap-4">
                    <div class="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center font-bold">${initials}</div>
                    <div class="text-left">
                        <div class="font-bold">${admin.username}</div>
                        <div class="text-xs text-gray-500">${admin.role === 'super_admin' ? 'Super Administrator' : 'Administrator'}</div>
                    </div>
                    <div class="ml-auto">
                        <span class="px-2 py-1 bg-green-100 text-green-700 text-[10px] font-bold rounded uppercase tracking-wider">Active</span>
                    </div>
                </div>
            `;
            usersList.insertAdjacentHTML('beforeend', userCard);
        });
    };

    // Modal control
    window.closeModal = () => {
        addAdminModal.classList.add('hidden');
        addAdminModal.classList.remove('flex');
    };

    addAdminBtn.addEventListener('click', () => {
        addAdminModal.classList.remove('hidden');
        addAdminModal.classList.add('flex');
    });

    // Handle form submission
    addAdminForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(addAdminForm);

        try {
            const response = await fetch('backend/add_admin.php', {
                method: 'POST',
                body: formData
            });
            const result = await response.json();

            if (result.status === 'success') {
                alert('Admin added successfully!');
                closeModal();
                addAdminForm.reset();
                fetchAdmins(); // Refresh the list
            } else {
                alert('Error: ' + result.message);
            }
        } catch (error) {
            alert('An error occurred. Please try again.');
        }
    });

    // Initial fetch
    fetchAdmins();
});
