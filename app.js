// Login functionality 
// since the dashboard is hidden, when login dashboard will apear

      document.getElementById('loginForm').addEventListener('submit', function(e) {
        e.preventDefault();
        const username = document.getElementById('username').value;
        const password = document.getElementById('password').value;
        
        // Simple validation - in a real app, this would be a server call
        if (username && password) {
          document.getElementById('loginPage').style.display = 'none';
          document.getElementById('dashboard').style.display = 'block';
          initializeCharts();
        }
      });

      // Logout functionality
      document.getElementById('logoutBtn').addEventListener('click', function() {
        document.getElementById('dashboard').style.display = 'none';
        document.getElementById('loginPage').style.display = 'flex';
        document.getElementById('loginForm').reset();
      });

      // Notifications dropdown
      const notificationsBtn = document.getElementById('notificationsBtn');
      const notificationDropdown = document.getElementById('notificationDropdown');
      
      notificationsBtn.addEventListener('click', function(e) {
        e.stopPropagation(); //prevent bubbling up action when clicked
        notificationDropdown.style.display = notificationDropdown.style.display === 'block' ? 'none' : 'block'; //if-else block
      });

      // Close dropdown when clicking outside
      document.addEventListener('click', function() {
        notificationDropdown.style.display = 'none';
      });

      // Mark all as read
      document.querySelector('.mark-all-read').addEventListener('click', function() {
        document.querySelectorAll('.notification-item.unread').forEach(item => {
          item.classList.remove('unread'); //removes the .unread class from each item
        });
        document.querySelectorAll('.notification-dot').forEach(dot => {
          dot.style.display = 'none'; //remove all the dots
        });
        document.querySelectorAll('.notification-badge').forEach(badge => {
          badge.textContent = '0';
        });
      });

      // Search functionality
      const searchInput = document.querySelector('.search-input');
      searchInput.addEventListener('keyup', function(e) {
        if (e.key === 'Enter') {
          const searchTerm = searchInput.value.toLowerCase();
          alert(`Searching for: ${searchTerm}`);
        }
      });

      // Sidebar navigation
      document.querySelectorAll('.sidebar-list-item').forEach(item => {
        item.addEventListener('click', function() {
          // Remove active class from all items
          document.querySelectorAll('.sidebar-list-item').forEach(i => {
            i.classList.remove('active'); //remove active state
          });

          // Add active class to clicked item
          this.classList.add('active'); 

          // Hide all pages
          document.querySelectorAll('.page').forEach(page => {
            page.classList.remove('active');
          });
          
          // Show selected page
          const pageId = this.getAttribute('data-page');
          document.getElementById(pageId).classList.add('active');
          
          // Close sidebar on mobile after selection
          if (window.innerWidth <= 992) {
            closeSidebar();
          }
        });
      });

      // Sidebar functions
      function openSidebar() {
        document.getElementById("sidebar").style.display = "block";
        document.getElementById("sidebar").classList.add("sidebar-responsive"); //classList is a built in js propertyy represent all the css class
      }

      function closeSidebar() {
        document.getElementById("sidebar").classList.remove("sidebar-responsive");
        if (window.innerWidth <= 992) {
          document.getElementById("sidebar").style.display = "none";
        }
      }

      // Initialize charts
      function initializeCharts() {
      // Bar Chart -Top 5 Products
        var barChartOptions = { //object that contains all settings for the bar chart
          series: [{
            data: [45, 32, 28, 25, 22],
            name: "Units Sold",
          }],
          chart: {
            type: "bar",
            background: "transparent",
            height: 350,
            toolbar: {
              show: false,
            },
          },
          colors: ["#D4AF37", "#B8860B", "#F5E8B8", "#E0E0E0", "#A0A0A0"],
          plotOptions: {
            bar: {
              distributed: true,
              borderRadius: 4,
              horizontal: false,
              columnWidth: "40%",
            }
          },
          dataLabels: {
            enabled: false,
          },
          fill: {
            opacity: 1,
          },
          grid: {
            borderColor: "#55596e",
            yaxis: {
              lines: {
                show: true,
              },
            },
            xaxis: {
              lines: {
                show: true,
              },
            },
          },
          legend: {
            labels: {
              colors: "#f5f7ff",
            },
            show: true,
            position: "top",
          },
          stroke: {
            colors: ["transparent"],
            show: true,
            width: 2
          },
          tooltip: {
            shared: true,
            intersect: false,
            theme: "dark",
          },
          xaxis: {
            categories: ["Wireless Headphones", "Smart Watch", "Bluetooth Speaker", "Gaming Mouse", "Mechanical Keyboard"],
            title: {
              style: {
                color: "#f5f7ff",
              },
            },
            axisBorder: {
              show: true,
              color: "#55596e",
            },
            axisTicks: {
              show: true,
              color: "#55596e",
            },
            labels: {
              style: {
                colors: "#f5f7ff",
              },
            },
          },
          yaxis: {
            title: {
              text: "Units Sold",
              style: {
                color:  "#f5f7ff",
              },
            },
            axisBorder: {
              color: "#55596e",
              show: true,
            },
            axisTicks: {
              color: "#55596e",
              show: true,
            },
            labels: {
              style: {
                colors: "#f5f7ff",
              },
            },
          }
        };

        var barChart = new ApexCharts(document.querySelector("#bar-chart"), barChartOptions);
        barChart.render();

        // Area Chart - Purchase and Sales Orders
        var areaChartOptions = {
          series: [
            {
              name: "Purchase Orders",
              data: [31, 40, 28, 51, 42, 109, 100],
            },
            {
              name: "Sales Orders",
              data: [11, 32, 45, 32, 34, 52, 41],
            },
          ],
          chart: {
            type: "area",
            background: "transparent",
            height: 350,
            stacked: false,
            toolbar: {
              show: false,
            },
          },
          colors: ["#D4AF37", "#367952"],
          labels: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul"],
          dataLabels: {
            enabled: false,
          },
          fill: {
            gradient: {
              opacityFrom: 0.4,
              opacityTo: 0.1,
              shadeIntensity: 1,
              stops: [0, 90, 100],
              type: "vertical",
            },
            type: "gradient",
          },
          grid: {
            borderColor: "#55596e",
            yaxis: {
              lines: {
                show: true,
              },
            },
            xaxis: {
              lines: {
                show: true,
              },
            },
          },
          legend: {
            labels: {
              colors: "#f5f7ff",
            },
            show: true,
            position: "top",
          },
          markers: {
            size: 6,
            strokeColors: "#1c1c1c",
            strokeWidth: 3,
          },
          stroke: {
            curve: "smooth",
          },
          xaxis: {
            axisBorder: {
              color: "#55596e",
              show: true,
            },
            axisTicks: {
              color: "#55596e",
              show: true,
            },
            labels: {
              offsetY: 5,
              style: {
                colors: "#f5f7ff",
              },
            },
          },
          yaxis: [
            {
              title: {
                text: "Purchase Orders",
                style: {
                  color: "#f5f7ff",
                },
              },
              labels: {
                style: {
                  colors: ["#f5f7ff"],
                },
              },
            },
            {
              opposite: true,
              title: {
                text: "Sales Orders",
                style: {
                  color: "#f5f7ff",
                },
              },
              labels: {
                style: {
                  colors: ["#f5f7ff"],
                },
              },
            },
          ],
          tooltip: {
            shared: true,
            intersect: false,
            theme: "dark",
          }
        };

        var areaChart = new ApexCharts(document.querySelector("#area-chart"), areaChartOptions);
        areaChart.render();
      }