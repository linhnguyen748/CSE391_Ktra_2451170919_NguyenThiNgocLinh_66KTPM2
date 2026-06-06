document.addEventListener('DOMContentLoaded', () => {
  
    const taskInput = document.querySelector('.add-task-container input'); 
    const addTaskBtn = document.querySelector('.add-task-container .text-end button'); // Nút Add
    const priorityBtns = document.querySelectorAll('.btn-priority'); // Các nút chọn Priority
    const taskListContainer = document.querySelector('.task-list-container'); // Khu vực hiển thị danh sách
    
    let currentPriority = 'Low'; 
    let tasks = []; 

    // 2. XỬ LÝ SỰ KIỆN CHỌN ƯU TIÊN (PRIORITY)
    priorityBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            priorityBtns.forEach(b => {
                b.classList.remove('btn-danger', 'btn-warning', 'btn-success', 'text-white');
                if (b.textContent === 'High') b.classList.add('btn-outline-danger');
                if (b.textContent === 'Medium') b.classList.add('btn-outline-warning', 'text-warning');
                if (b.textContent === 'Low') b.classList.add('btn-outline-success');
            });

            // Bước 2: Đổi màu cho nút vừa được click (active)
            const clickedBtn = e.target;
            currentPriority = clickedBtn.textContent; 
            
            clickedBtn.classList.remove('btn-outline-danger', 'btn-outline-warning', 'btn-outline-success', 'text-warning');
            
            if (currentPriority === 'High') clickedBtn.classList.add('btn-danger');
            if (currentPriority === 'Medium') clickedBtn.classList.add('btn-warning', 'text-white');
            if (currentPriority === 'Low') clickedBtn.classList.add('btn-success');
        });
    });

    // 3. LẤY DỮ LIỆU TỪ TỆP DATA.JSON
    fetch('data.json')
        .then(response => response.json())
        .then(data => {
            tasks = data; // Gán dữ liệu lấy được vào mảng tasks
            renderTasks(); // Gọi hàm hiển thị ra màn hình
        })
        .catch(error => {
            console.error('Lỗi khi tải dữ liệu từ data.json:', error);
            // Nếu không có file json (chạy local file://), tạo sẵn mảng rỗng để không bị lỗi
            renderTasks();
        });

    // 4. HÀM HIỂN THỊ (RENDER) DANH SÁCH TASK
    function renderTasks() {
        const headerHTML = `
            <div class="d-flex justify-content-between align-items-center mb-4">
                <h2 class="fw-bold m-0" style="color: #111827;">Task List</h2>
                <button class="btn btn-purple">
                    <i class="bi bi-plus-lg"></i> Add Task
                </button>
            </div>
        `;
        
        let tasksHTML = '';
        
        // Duyệt qua từng phần tử trong mảng tasks để tạo chuỗi HTML
        tasks.forEach(task => {
            // Xác định class màu sắc theo Priority
            let priorityClass = '';
            if (task.priority === 'High') priorityClass = 'text-danger';
            else if (task.priority === 'Medium') priorityClass = 'text-warning';
            else if (task.priority === 'Low') priorityClass = 'text-success';

            // Xác định Icon theo Status
            let statusIcon = '';
            if (task.status === 'Done') {
                statusIcon = `<i class="bi bi-circle text-primary fs-4" style="color: #7b5ff2 !important;"></i>`;
            } else if (task.status === 'In Progress') {
                statusIcon = `<i class="bi bi-arrow-repeat text-primary fs-4" style="color: #7b5ff2 !important;"></i>`;
            } else { // To Do
                statusIcon = `<i class="bi bi-circle text-muted fs-4"></i>`;
            }

            // Nối chuỗi HTML
            tasksHTML += `
                <div class="task-card d-flex align-items-center justify-content-between">
                    <div style="width: 30%;">
                        <div class="label-text">Task</div>
                        <div class="fw-medium">${task.name}</div>
                    </div>
                    <div style="width: 20%;">
                        <div class="label-text">Priority</div>
                        <div class="${priorityClass} fw-bold fs-6">${task.priority}</div>
                    </div>
                    <div style="width: 20%; text-align: center;">
                        <span class="status-badge">${task.status}</span>
                    </div>
                    <div style="width: 10%; text-align: center;">
                        ${statusIcon}
                    </div>
                    <div style="width: 15%; text-align: right;">
                        <i class="bi bi-pencil-square icon-action text-dark me-2"></i>
                        <i class="bi bi-trash icon-action text-danger"></i>
                    </div>
                </div>
            `;
        });

        // Cập nhật lại giao diện
        taskListContainer.innerHTML = headerHTML + tasksHTML;
    }

    // 5. XỬ LÝ SỰ KIỆN THÊM MỚI (VALIDATION)
    addTaskBtn.addEventListener('click', () => {
        const taskName = taskInput.value.trim();

        // VALIDATE 1: Ktra rỗng
        if (!taskName) {
            alert('Vui lòng nhập tên Task!');
            taskInput.focus();
            return;
        }

        // VALIDATE 2: Tên Task không quá 100 kí tự
        if (taskName.length > 100) {
            alert(`Tên Task không được vượt quá 100 kí tự! (Hiện tại bạn nhập: ${taskName.length} kí tự)`);
            taskInput.focus();
            return;
        }

        // Tạo Object Task mới (mặc định trạng thái là To Do)
        const newTask = {
            id: Date.now(), // Random ID
            name: taskName,
            priority: currentPriority,
            status: 'To Do' 
        };

        // Thêm vào mảng dữ liệu và Render lại giao diện
        tasks.push(newTask);
        renderTasks();

        // Reset lại form sau khi thêm thành công
        taskInput.value = '';
        alert('Thêm Task thành công!');
    });
});