using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net.Sockets;
using System.Threading;
using System.Windows.Forms;

namespace SmartMathLearningLauncher
{
    public class MainForm : Form
    {
        private Process _serverProc;
        private readonly string _rootDir;
        private readonly string _adminUrl = "http://127.0.0.1:8787/admin";
        private readonly string _studentUrl = "https://dttung210.github.io/smart-math-learning/";
        private Label _statusLabel;

        public MainForm(string rootDir)
        {
            _rootDir = rootDir;
            Text = "SMART MATH LEARNING — Quản trị";
            Size = new Size(440, 240);
            StartPosition = FormStartPosition.CenterScreen;
            FormBorderStyle = FormBorderStyle.FixedDialog;
            MaximizeBox = false;
            BackColor = Color.FromArgb(248, 250, 252);
            Font = new Font("Segoe UI", 9.5f);

            var title = new Label
            {
                Text = "SMART MATH LEARNING — Quản trị Cục bộ",
                Font = new Font("Segoe UI", 11.5f, FontStyle.Bold),
                ForeColor = Color.FromArgb(15, 23, 42),
                Location = new Point(20, 18),
                AutoSize = true
            };

            _statusLabel = new Label
            {
                Text = "Đang khởi động máy chủ quản trị...",
                ForeColor = Color.FromArgb(71, 85, 105),
                Location = new Point(20, 50),
                Size = new Size(390, 40)
            };

            var btnAdmin = new Button
            {
                Text = "Mở trang Quản trị",
                BackColor = Color.FromArgb(37, 99, 235),
                ForeColor = Color.White,
                FlatStyle = FlatStyle.Flat,
                Location = new Point(20, 102),
                Size = new Size(185, 38)
            };
            btnAdmin.FlatAppearance.BorderSize = 0;
            btnAdmin.Click += (s, e) => Process.Start(new ProcessStartInfo(_adminUrl) { UseShellExecute = true });

            var btnStudent = new Button
            {
                Text = "Mở trang Học sinh",
                BackColor = Color.White,
                ForeColor = Color.FromArgb(15, 23, 42),
                FlatStyle = FlatStyle.Flat,
                Location = new Point(218, 102),
                Size = new Size(185, 38)
            };
            btnStudent.Click += (s, e) => Process.Start(new ProcessStartInfo(_studentUrl) { UseShellExecute = true });

            var btnExit = new Button
            {
                Text = "Tắt máy chủ & Thoát",
                BackColor = Color.FromArgb(226, 232, 240),
                ForeColor = Color.FromArgb(15, 23, 42),
                FlatStyle = FlatStyle.Flat,
                Location = new Point(20, 152),
                Size = new Size(383, 34)
            };
            btnExit.FlatAppearance.BorderSize = 0;
            btnExit.Click += (s, e) => Close();

            Controls.Add(title);
            Controls.Add(_statusLabel);
            Controls.Add(btnAdmin);
            Controls.Add(btnStudent);
            Controls.Add(btnExit);

            Load += (s, e) => StartServer();
            FormClosing += (s, e) => StopServer();
        }

        private string FindNodeExe()
        {
            string localNode = Path.Combine(
                Environment.GetFolderPath(Environment.SpecialFolder.UserProfile),
                @".local\programs\nodejs\node.exe"
            );
            if (File.Exists(localNode)) return localNode;

            string pfNode = Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"nodejs\node.exe");
            if (File.Exists(pfNode)) return pfNode;

            return "node.exe";
        }

        private void StartServer()
        {
            string serverScript = Path.Combine(_rootDir, @"scripts\admin-server.mjs");
            if (!File.Exists(serverScript))
            {
                _statusLabel.Text = "Lỗi: Không tìm thấy scripts\\admin-server.mjs";
                _statusLabel.ForeColor = Color.Red;
                return;
            }

            try
            {
                var psi = new ProcessStartInfo
                {
                    FileName = FindNodeExe(),
                    Arguments = "\"" + serverScript + "\"",
                    WorkingDirectory = _rootDir,
                    UseShellExecute = false,
                    CreateNoWindow = true
                };
                _serverProc = Process.Start(psi);

                new Thread(() =>
                {
                    bool ready = false;
                    for (int i = 0; i < 30; i++)
                    {
                        try
                        {
                            using (var client = new TcpClient())
                            {
                                client.Connect("127.0.0.1", 8787);
                                ready = true;
                                break;
                            }
                        }
                        catch
                        {
                            Thread.Sleep(200);
                        }
                    }

                    BeginInvoke((Action)(() =>
                    {
                        if (ready)
                        {
                            _statusLabel.Text = "Máy chủ đang chạy tại http://127.0.0.1:8787/admin\nGiữ cửa sổ này mở khi quản trị; bấm Thoát để tắt.";
                            _statusLabel.ForeColor = Color.FromArgb(21, 128, 61);
                            Process.Start(new ProcessStartInfo(_adminUrl) { UseShellExecute = true });
                        }
                        else
                        {
                            _statusLabel.Text = "Không khởi động được cổng 8787. Kiểm tra xem ứng dụng đã mở sẵn chưa.";
                            _statusLabel.ForeColor = Color.FromArgb(180, 83, 9);
                        }
                    }));
                }) { IsBackground = true }.Start();
            }
            catch (Exception ex)
            {
                _statusLabel.Text = "Lỗi khởi động: " + ex.Message;
                _statusLabel.ForeColor = Color.Red;
            }
        }

        private void StopServer()
        {
            try
            {
                if (_serverProc != null && !_serverProc.HasExited)
                {
                    _serverProc.Kill();
                }
            }
            catch { }
        }

        [STAThread]
        public static void Main()
        {
            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);
            string exeDir = AppDomain.CurrentDomain.BaseDirectory;
            Application.Run(new MainForm(exeDir));
        }
    }
}
