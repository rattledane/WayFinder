document.addEventListener('DOMContentLoaded', () => {
    const itemsTableBody = document.getElementById('itemsTableBody');
    const addItemModal = document.getElementById('addItemModal');
    const addItemBtn = document.getElementById('addItemBtn');
    const addItemForm = document.getElementById('addItemForm');
    const itemSearch = document.getElementById('itemSearch');
    const statusFilter = document.getElementById('statusFilter');

    let inventoryData = [];

    // Function to fetch and display inventory
    const fetchInventory = async () => {
        try {
            const response = await fetch('backend/get_inventory.php');
            const result = await response.json();
            
            if (result.status === 'success') {
                inventoryData = result.data;
                renderInventory(inventoryData);
            } else {
                itemsTableBody.innerHTML = `<tr><td colspan="6" class="p-12 text-center text-red-500">Failed to load inventory: ${result.message}</td></tr>`;
            }
        } catch (error) {
            itemsTableBody.innerHTML = `<tr><td colspan="6" class="p-12 text-center text-red-500">Error connecting to server</td></tr>`;
        }
    };

    // Function to render inventory in the table
    const renderInventory = (items) => {
        itemsTableBody.innerHTML = '';
        
        if (items.length === 0) {
            itemsTableBody.innerHTML = '<tr><td colspan="6" class="p-12 text-center text-gray-400 italic">No items found matching your criteria.</td></tr>';
            return;
        }

        items.forEach(item => {
            const date = new Date(item.created_at).toLocaleDateString('en-US', {
                year: 'numeric', month: 'short', day: 'numeric'
            });

            const statusColors = {
                'Pending': 'bg-yellow-100 text-yellow-700',
                'Active': 'bg-blue-100 text-blue-700',
                'Resolved': 'bg-green-100 text-green-700',
                'Rejected': 'bg-red-100 text-red-700'
            };

            const row = `
                <tr class="hover:bg-surface-container-low transition-colors group">
                    <td class="p-4 align-middle">
                        <span class="font-mono text-sm font-semibold text-primary">#${item.ticket_number}</span>
                    </td>
                    <td class="p-4 align-middle">
                        <div class="flex items-center gap-3">
                            ${item.image_path ? 
                                `<img src="../${item.image_path}" class="w-10 h-10 rounded-lg object-cover border border-outline-variant">` : 
                                `<div class="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-gray-400"><span class="material-symbols-outlined text-[20px]">image</span></div>`
                            }
                            <div>
                                <div class="font-semibold text-on-surface">${item.item_name}</div>
                                <div class="text-xs text-gray-500 truncate max-w-[200px]">${item.description}</div>
                            </div>
                        </div>
                    </td>
                    <td class="p-4 align-middle">
                        <span class="text-sm px-2 py-1 rounded-md bg-gray-100 text-gray-600 font-medium">${item.report_type}</span>
                    </td>
                    <td class="p-4 align-middle text-sm text-gray-500">
                        ${date}
                    </td>
                    <td class="p-4 align-middle">
                        <span class="px-2.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${statusColors[item.status] || 'bg-gray-100'}">
                            ${item.status}
                        </span>
                    </td>
                    <td class="p-4 align-middle text-right">
                        <button onclick="updateStatus('${item.ticket_number}')" class="p-2 text-gray-400 hover:text-primary transition-colors">
                            <span class="material-symbols-outlined">edit</span>
                        </button>
                    </td>
                </tr>
            `;
            itemsTableBody.insertAdjacentHTML('beforeend', row);
        });
    };

    // Filter and Search logic
    const applyFilters = () => {
        const searchTerm = itemSearch.value.toLowerCase();
        const selectedStatus = statusFilter.value;

        const filtered = inventoryData.filter(item => {
            const matchesSearch = item.item_name.toLowerCase().includes(searchTerm) || 
                                 item.description.toLowerCase().includes(searchTerm) || 
                                 item.ticket_number.toLowerCase().includes(searchTerm);
            const matchesStatus = selectedStatus === 'all' || item.status === selectedStatus;
            
            return matchesSearch && matchesStatus;
        });

        renderInventory(filtered);
    };

    itemSearch.addEventListener('input', applyFilters);
    statusFilter.addEventListener('change', applyFilters);

    // Modal control
    window.closeModal = () => {
        addItemModal.classList.add('hidden');
        addItemModal.classList.remove('flex');
    };

    addItemBtn.addEventListener('click', () => {
        addItemModal.classList.remove('hidden');
        addItemModal.classList.add('flex');
    });

    // Handle form submission
    addItemForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const formData = new FormData(addItemForm);

        try {
            const response = await fetch('backend/add_item_admin.php', {
                method: 'POST',
                body: formData
            });
            const result = await response.json();

            if (result.status === 'success') {
                alert('Item added successfully! Ticket: ' + result.ticket);
                closeModal();
                addItemForm.reset();
                fetchInventory();
            } else {
                alert('Error: ' + result.message);
            }
        } catch (error) {
            alert('An error occurred. Please try again.');
        }
    });

    // Placeholder for update status
    window.updateStatus = (ticket) => {
        // You can implement status update logic here
        const newStatus = prompt("Enter new status (Pending, Active, Resolved, Rejected):", "Active");
        if (newStatus) {
            fetch('backend/update_status.php', {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: `ticket_number=${ticket}&status=${newStatus}`
            })
            .then(res => res.json())
            .then(result => {
                if (result.status === 'success') {
                    fetchInventory();
                } else {
                    alert(result.message);
                }
            });
        }
    };

    // Initial fetch
    fetchInventory();
});
