document.addEventListener('DOMContentLoaded', function() {
        const taskInput = document.querySelector('.add-task-container input'); 
        const addBtn = document.querySelector('.add-task-container .text-end button'); 
        const taskListContainer = document.querySelector('.task-list-container'); 
        const priorityBtns = document.querySelectorAll('.btn-priority'); 
        
        let selectedPriority = 'Low'; // Mặc định là Low
        let editingTaskCard = null;   // Biến lưu trữ Task đang được chỉnh sửa

        // 1. Hàm hỗ trợ: Cập nhật màu sắc cho các nút Priority
        function updatePriorityButtons(priority) {
            selectedPriority = priority;
            // Xóa màu active của tất cả các nút
            priorityBtns[0].className = 'btn btn-outline-danger btn-priority';
            priorityBtns[1].className = 'btn btn-outline-warning btn-priority text-warning';
            priorityBtns[2].className = 'btn btn-outline-success btn-priority';

            // Active màu cho nút được chọn
            if (priority === 'High') priorityBtns[0].className = 'btn btn-danger btn-priority';
            if (priority === 'Medium') priorityBtns[1].className = 'btn btn-warning btn-priority text-white';
            if (priority === 'Low') priorityBtns[2].className = 'btn btn-success btn-priority';
        }

        // Gắn sự kiện cho nút Priority
        priorityBtns.forEach(btn => {
            btn.addEventListener('click', function() {
                updatePriorityButtons(this.innerText);
            });
        });

        // 2. XỬ LÝ SỰ KIỆN: THÊM MỚI HOẶC CẬP NHẬT (ADD / UPDATE)
        addBtn.addEventListener('click', function() {
            const taskName = taskInput.value.trim();

            if (taskName === '') {
                alert('Vui lòng nhập tên công việc!');
                taskInput.focus();
                return;
            }

            if (taskName.length > 100) {
                alert(`Tên công việc không được vượt quá 100 ký tự!`);
                taskInput.focus();
                return;
            }

            let priorityColorClass = '';
            if (selectedPriority === 'High') priorityColorClass = 'text-danger';
            else if (selectedPriority === 'Medium') priorityColorClass = 'text-warning';
            else priorityColorClass = 'text-success';

            if (editingTaskCard) {
                // ---> NẾU ĐANG Ở CHẾ ĐỘ SỬA (UPDATE)
                editingTaskCard.querySelector('.fw-medium').innerText = taskName;
                
                const priorityEl = editingTaskCard.querySelector('.fs-6');
                priorityEl.className = `${priorityColorClass} fw-bold fs-6`;
                priorityEl.innerText = selectedPriority;

                // Trả Form về trạng thái thêm mới bình thường
                editingTaskCard = null;
                addBtn.innerText = 'Add';
                alert('Cập nhật Task thành công!');
                
            } else {
                // ---> NẾU ĐANG Ở CHẾ ĐỘ THÊM MỚI (ADD)
                const newTaskHTML = `
                    <div class="task-card d-flex align-items-center justify-content-between">
                        <div style="width: 30%;">
                            <div class="label-text">Task</div>
                            <div class="fw-medium">${taskName}</div>
                        </div>
                        <div style="width: 20%;">
                            <div class="label-text">Priority</div>
                            <div class="${priorityColorClass} fw-bold fs-6">${selectedPriority}</div>
                        </div>
                        <div style="width: 20%; text-align: center;">
                            <span class="status-badge">To Do</span>
                        </div>
                        <div style="width: 10%; text-align: center;">
                            <i class="bi bi-circle text-muted fs-4"></i>
                        </div>
                        <div style="width: 15%; text-align: right;">
                            <i class="bi bi-pencil-square icon-action text-dark me-2"></i>
                            <i class="bi bi-trash icon-action text-danger"></i>
                        </div>
                    </div>
                `;
                taskListContainer.insertAdjacentHTML('beforeend', newTaskHTML);
            }

            // Xóa rỗng input và đưa Priority về Low sau khi Add/Update
            taskInput.value = '';
            updatePriorityButtons('Low');
        });

        // 3. XỬ LÝ SỰ KIỆN: XÓA VÀ SỬA (Dùng Event Delegation)
        taskListContainer.addEventListener('click', function(e) {
            
            // Nếu bấm vào icon XÓA (thùng rác)
            if (e.target.classList.contains('bi-trash')) {
                if (confirm('Bạn có chắc chắn muốn xóa công việc này?')) {
                    // Tìm thẻ task-card bao bọc icon đó và xóa khỏi giao diện
                    e.target.closest('.task-card').remove();
                }
            }

            // Nếu bấm vào icon SỬA (cây bút)
            if (e.target.classList.contains('bi-pencil-square')) {
                const taskCard = e.target.closest('.task-card');
                const taskName = taskCard.querySelector('.fw-medium').innerText;
                const taskPriority = taskCard.querySelector('.fs-6').innerText;

                // Đẩy dữ liệu ngược lên Form
                taskInput.value = taskName;
                updatePriorityButtons(taskPriority);

                // Chuyển sang chế độ Update
                editingTaskCard = taskCard;
                addBtn.innerText = 'Update'; // Đổi chữ Add thành Update
                taskInput.focus();           // Đưa con trỏ nhấp nháy vào ô nhập
            }
        });
    });