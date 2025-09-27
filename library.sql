-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Sep 27, 2025 at 01:13 PM
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";


/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

--
-- Database: `library`
--

-- --------------------------------------------------------

--
-- Table structure for table `books`
--

CREATE TABLE `books` (
  `id` char(36) NOT NULL,
  `title` varchar(200) NOT NULL,
  `author` varchar(160) NOT NULL,
  `category` varchar(120) DEFAULT NULL,
  `description` text DEFAULT NULL,
  `stock` int(11) NOT NULL DEFAULT 0,
  `cover_color` varchar(60) DEFAULT NULL,
  `cover_image_url` varchar(500) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `books`
--

INSERT INTO `books` (`id`, `title`, `author`, `category`, `description`, `stock`, `cover_color`, `cover_image_url`, `created_at`, `updated_at`) VALUES
('1', 'Harry Potter và Phòng Chứa Bí Mật', 'J. K. Rowling', 'Tiểu Thuyết', 'Harry khổ sở mong ngóng cho kì nghỉ hè kinh khủng với gia đình Dursley kết thúc. Nhưng một con gia tinh bé nhỏ tội nghiệp đã cảnh báo cho Harry biết về mối nguy hiểm chết người đang chờ cậu ở trường Hogwarts.\n\nTrở lại trường học, Harry nghe một tin đồn đang lan truyền về phòng chứa bí mật, nơi cất giữ những bí ẩn đáng sợ dành cho giới phù thủy có nguồn gốc Muggle. Có kẻ nào đó đang phù phép làm tê liệt mọi người, khiến họ gần như đã chết, và một lời cảnh báo kinh hoàng được tìm thấy trên bức tường. Mối nghi ngờ hàng đầu – và luôn luôn sai lầm – là Harry. Nhưng một việc còn đen tối hơn thế đã được hé mở.', 5, '#d65151', 'https://dtv-ebook.com.vn/images/Cover/34460806195_0721b9178a_z.jpg', '2025-09-27 05:04:56', '2025-09-27 10:47:49'),
('2', 'Ba Chàng Lính Ngự Lâm', 'Alexandre Dumas', 'Tiểu Thuyết', 'Bộ tiểu thuyết kể về những cuộc phiêu lưu của chàng lính ngự lâm d\'Artagnan, từ lúc anh còn trẻ cho đến lúc già. \"Ba người lính ngự lâm\" là cuốn nổi tiếng nhất và cũng là hay nhất trong bộ ba, đã được dựng thành phim nhiều lần, cũng như phim truyền hình, phim hoạt hình Pháp, và hoạt hình Nhật Bản.', 4, 'var(--accent-amber)', 'https://dtv-ebook.com.vn/images/Cover/35136815766_6294175843_o.jpg', '2025-09-27 05:04:56', '2025-09-27 10:50:11'),
('7a42d389-5733-4436-9f63-dace75d08a5b', 'Harry Potter và Chiếc Cốc Lửa', 'J. K. Rowling', 'Tiểu Thuyết', 'Harry Potter và chiếc cốc lửa (tiếng Anh: Harry Potter and the Goblet of Fire) là câu chuyện về năm thứ tư của Harry Potter tại Hogwarts. Đây là bộ truyện mà cô J.K. Rowling tâm đắc nhất trong 7 tập.', 1, 'var(--accent-slate)', 'https://isach.info/images/story/cover/harry_potter_va_chiec_coc_lua__j_k_rowling.jpg', '2025-09-27 10:46:19', '2025-09-27 11:01:12');

-- --------------------------------------------------------

--
-- Table structure for table `loans`
--

CREATE TABLE `loans` (
  `id` char(36) NOT NULL,
  `user_id` char(36) NOT NULL,
  `book_id` char(36) NOT NULL,
  `status` enum('borrowed','returned') NOT NULL DEFAULT 'borrowed',
  `borrowed_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `returned_at` timestamp NULL DEFAULT NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `loans`
--

INSERT INTO `loans` (`id`, `user_id`, `book_id`, `status`, `borrowed_at`, `returned_at`) VALUES
('78e17439-2fc4-4016-a2d4-b2541504e663', '4d053401-334c-4991-94fb-40449616c714', '2', 'returned', '2025-09-27 10:43:21', '2025-09-27 10:43:33'),
('ff936957-0fd0-4682-a52c-8b5ea1c7681e', 'dfbccbc8-015a-4dd5-81a6-6398a731f0d8', '7a42d389-5733-4436-9f63-dace75d08a5b', 'returned', '2025-09-27 10:55:12', '2025-09-27 11:01:12');

-- --------------------------------------------------------

--
-- Table structure for table `users`
--

CREATE TABLE `users` (
  `id` char(36) NOT NULL,
  `name` varchar(120) NOT NULL,
  `email` varchar(160) NOT NULL,
  `password_hash` varchar(255) NOT NULL,
  `is_admin` tinyint(1) NOT NULL DEFAULT 0,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp(),
  `updated_at` timestamp NOT NULL DEFAULT current_timestamp() ON UPDATE current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `users`
--

INSERT INTO `users` (`id`, `name`, `email`, `password_hash`, `is_admin`, `created_at`, `updated_at`) VALUES
('4d053401-334c-4991-94fb-40449616c714', 'Alarm Tran', 'admin@gmail.com', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 1, '2025-09-27 10:41:45', '2025-09-27 10:43:56'),
('dfbccbc8-015a-4dd5-81a6-6398a731f0d8', 'Nguyễn Văn A', 'a@a.com', '8d969eef6ecad3c29a3a629280e686cf0c3f5d5a86aff3ca12020c923adc6c92', 0, '2025-09-27 10:55:10', '2025-09-27 10:55:10');

-- --------------------------------------------------------

--
-- Table structure for table `user_logs`
--

CREATE TABLE `user_logs` (
  `id` bigint(20) UNSIGNED NOT NULL,
  `user_id` char(36) NOT NULL,
  `action` varchar(120) NOT NULL,
  `details` longtext CHARACTER SET utf8mb4 COLLATE utf8mb4_bin DEFAULT NULL CHECK (json_valid(`details`)),
  `ip_address` varchar(64) DEFAULT NULL,
  `created_at` timestamp NOT NULL DEFAULT current_timestamp()
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_general_ci;

--
-- Dumping data for table `user_logs`
--

INSERT INTO `user_logs` (`id`, `user_id`, `action`, `details`, `ip_address`, `created_at`) VALUES
(1, '4d053401-334c-4991-94fb-40449616c714', 'REGISTER', '{\"status\":\"success\"}', NULL, '2025-09-27 10:41:45'),
(2, '4d053401-334c-4991-94fb-40449616c714', 'REQUEST_LOAN', '{\"bookId\":\"2\"}', NULL, '2025-09-27 10:43:21'),
(3, '4d053401-334c-4991-94fb-40449616c714', 'RETURN_LOAN', '{\"loanId\":\"78e17439-2fc4-4016-a2d4-b2541504e663\"}', NULL, '2025-09-27 10:43:33'),
(4, '4d053401-334c-4991-94fb-40449616c714', 'LOGIN', '{\"status\":\"success\"}', NULL, '2025-09-27 10:44:13'),
(5, 'dfbccbc8-015a-4dd5-81a6-6398a731f0d8', 'REGISTER', '{\"status\":\"success\"}', NULL, '2025-09-27 10:55:10'),
(6, 'dfbccbc8-015a-4dd5-81a6-6398a731f0d8', 'REQUEST_LOAN', '{\"bookId\":\"7a42d389-5733-4436-9f63-dace75d08a5b\"}', NULL, '2025-09-27 10:55:12'),
(7, 'dfbccbc8-015a-4dd5-81a6-6398a731f0d8', 'RETURN_LOAN', '{\"loanId\":\"ff936957-0fd0-4682-a52c-8b5ea1c7681e\"}', NULL, '2025-09-27 11:01:12');

--
-- Indexes for dumped tables
--

--
-- Indexes for table `books`
--
ALTER TABLE `books`
  ADD PRIMARY KEY (`id`);

--
-- Indexes for table `loans`
--
ALTER TABLE `loans`
  ADD PRIMARY KEY (`id`),
  ADD KEY `idx_loans_user_id` (`user_id`),
  ADD KEY `idx_loans_book_id` (`book_id`);

--
-- Indexes for table `users`
--
ALTER TABLE `users`
  ADD PRIMARY KEY (`id`),
  ADD UNIQUE KEY `email` (`email`);

--
-- Indexes for table `user_logs`
--
ALTER TABLE `user_logs`
  ADD PRIMARY KEY (`id`),
  ADD KEY `user_id` (`user_id`);

--
-- AUTO_INCREMENT for dumped tables
--

--
-- AUTO_INCREMENT for table `user_logs`
--
ALTER TABLE `user_logs`
  MODIFY `id` bigint(20) UNSIGNED NOT NULL AUTO_INCREMENT, AUTO_INCREMENT=8;

--
-- Constraints for dumped tables
--

--
-- Constraints for table `loans`
--
ALTER TABLE `loans`
  ADD CONSTRAINT `fk_loans_book` FOREIGN KEY (`book_id`) REFERENCES `books` (`id`) ON DELETE CASCADE,
  ADD CONSTRAINT `fk_loans_user` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;

--
-- Constraints for table `user_logs`
--
ALTER TABLE `user_logs`
  ADD CONSTRAINT `user_logs_ibfk_1` FOREIGN KEY (`user_id`) REFERENCES `users` (`id`) ON DELETE CASCADE;
COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
