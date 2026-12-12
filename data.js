// Dữ liệu ôn tập Kinh tế chính trị Mác - Lênin - Trường ĐH Bách khoa (DUT)
// Nguồn: 190 câu bài tập của cô Nguyễn Thị Kiều Trinh + 8 đề thi mẫu cuối kỳ tại DUT + 8 bài tính toán thầy Văn Công Vũ

const CHAPTERS = [
  {
    "id": 1,
    "shortTitle": "Chương 1",
    "title": "Chương 1: Đối tượng, phương pháp nghiên cứu và chức năng của KTCT Mác - Lênin",
    "questions": [
      {
        "id": "c1_q1",
        "chapter": 1,
        "num": 1,
        "question": "Đối tượng nghiên cứu của kinh tế chính trị Mác – Lênin là một ngành sản xuất cụ thể nào đó.",
        "answer": false,
        "explanation": "Vì đối tượng nghiên cứu của kinh tế chính trị Mác - Lênin là các mối quan hệ sản xuất và trao đổi trong phương thức sản xuất mà các quan hệ đó hình thành và phát triển."
      },
      {
        "id": "c1_q2",
        "chapter": 1,
        "num": 2,
        "question": "Đối tượng nghiên cứu của kinh tế chính trị Mác – Lênin là quá trình lưu thông của của cải trong nền kinh tế.",
        "answer": false,
        "explanation": "Vì đối tượng nghiên cứu là hệ thống các mối quan hệ sản xuất và trao đổi."
      },
      {
        "id": "c1_q3",
        "chapter": 1,
        "num": 3,
        "question": "Mục đích của kinh tế chính trị Mác – Lênin là tìm ra cách thức giúp cho nền kinh tế trở nên giàu có.",
        "answer": false,
        "explanation": "Vì mục đích để phát triển các quy luật kinh tế khách quan chi phối các mối quan hệ sản xuất và trao đổi."
      },
      {
        "id": "c1_q4",
        "chapter": 1,
        "num": 4,
        "question": "Quy luật kinh tế là những mối liên hệ phản ánh bản chất, chủ quan, lặp đi lặp lại của các hiện tượng tự nhiên đang diễn ra xung quanh cuộc sống của con người.",
        "answer": false,
        "explanation": "Vì mang tính khách quan và lặp đi lặp lại của các hoạt động kinh tế.",
        "showLawTable": true
      },
      {
        "id": "c1_q5",
        "chapter": 1,
        "num": 5,
        "question": "Chính sách kinh tế là sự vận dụng của các quy luật kinh tế vào quản lý nền kinh tế nên nó phải mang tính chất khách quan.",
        "answer": false,
        "explanation": "Vì nó là sản phẩm chủ quan của con người trên cơ sở nhận thức và vận dụng các quy luật khách quan.",
        "showLawTable": true
      },
      {
        "id": "c1_q6",
        "chapter": 1,
        "num": 6,
        "question": "Chính sách kinh tế là sự vận dụng của các quy luật kinh tế vào quản lý nền kinh tế của con người nên nó phải mang tính chất chủ quan.",
        "answer": true,
        "explanation": "Vì nó là những biện pháp do nhà nước đề ra để tác động vào nền kinh tế.",
        "showLawTable": true
      },
      {
        "id": "c1_q7",
        "chapter": 1,
        "num": 7,
        "question": "Chính sách kinh tế là sự vận dụng của các quy luật kinh tế vào quản lý nền kinh tế nên chính sách kinh tế chính là quy luật kinh tế.",
        "answer": false,
        "explanation": "Vì quy luật kinh tế mang tính khách quan, chính sách kinh tế mang tính chủ quan.",
        "showLawTable": true
      },
      {
        "id": "c1_q8",
        "chapter": 1,
        "num": 8,
        "question": "Quy luật kinh tế là khách quan, do đó không cần thực hiện các hoạt động kinh tế thì quy luật kinh tế vẫn tác động đến nền kinh tế.",
        "answer": false,
        "explanation": "Vì chỉ phát huy khi thông qua hoạt động kinh tế.",
        "showLawTable": true
      },
      {
        "id": "c1_q9",
        "chapter": 1,
        "num": 9,
        "question": "Quy luật kinh tế cũng giống như quy luật tự nhiên vì đều không phụ thuộc vào ý muốn chủ quan của con người.",
        "answer": true,
        "explanation": "Vì nó diễn ra độc lập.",
        "showLawTable": true
      },
      {
        "id": "c1_q10",
        "chapter": 1,
        "num": 10,
        "question": "Giống như quy luật tự nhiên, quy luật kinh tế là khách quan, do đó con người có hay không thực hiện các hoạt động kinh tế thì nó vẫn tác động đến con người.",
        "answer": false,
        "explanation": "Vì quy luật kinh tế chỉ phát huy khi có hoạt động kinh tế của con người.",
        "showLawTable": true
      }
    ]
  },
  {
    "id": 2,
    "shortTitle": "Chương 2",
    "title": "Chương 2: Hàng hóa, thị trường và vai trò của các chủ thể tham gia thị trường",
    "questions": [
      {
        "id": "c2_q1",
        "chapter": 2,
        "num": 1,
        "question": "Sản xuất hàng hóa là kiểu sản xuất mà sản phẩm làm ra nhằm thỏa mãn nhu cầu của người sản xuất cũng như của cả xã hội.",
        "answer": false,
        "explanation": "Vì sản xuất hàng hóa là tổ chức kinh tế mà sản phẩm được sản xuất ra là để buôn bán, trao đổi."
      },
      {
        "id": "c2_q2",
        "chapter": 2,
        "num": 2,
        "question": "Sản xuất hàng hóa và sản xuất tự cung tự cấp khác nhau cơ bản ở quy mô tổ chức sản xuất.",
        "answer": false,
        "explanation": "Khác nhau ở mục đích, nhu cầu."
      },
      {
        "id": "c2_q3",
        "chapter": 2,
        "num": 3,
        "question": "Do sự phát triển của sản xuất nên trong nền kinh tế của con người hiện nay chỉ tồn tại các hoạt động sản xuất hàng hóa mà thôi.",
        "answer": false,
        "explanation": "Vì ở thế giới vẫn tồn tại hình thức tự cung tự cấp."
      },
      {
        "id": "c2_q4",
        "chapter": 2,
        "num": 4,
        "question": "Chỉ cần trong xã hội có sự phân công lao động xã hội là sản xuất hàng hóa sẽ được hình thành.",
        "answer": false,
        "explanation": "Vì thiếu điều kiện cần: sự tách biệt tương đối về mặt kinh tế giữa các chủ thể sản xuất."
      },
      {
        "id": "c2_q5",
        "chapter": 2,
        "num": 5,
        "question": "Sản xuất hàng hóa ra đời và phát triển cùng với sự hình thành và phát triển của xã hội loài người.",
        "answer": false,
        "explanation": "Vì thời kỳ đầu là sản xuất tự cung tự cấp và nó không xuất hiện đồng thời."
      },
      {
        "id": "c2_q6",
        "chapter": 2,
        "num": 6,
        "question": "Sản xuất hàng hóa là kiểu sản xuất tồn tại mãi mãi.",
        "answer": false,
        "explanation": "Vì nó chỉ ra đời và tồn tại khi có đủ điều kiện khách quan: phân công lao động xã hội và sự tách biệt tương đối về kinh tế."
      },
      {
        "id": "c2_q7",
        "chapter": 2,
        "num": 7,
        "question": "Bất kỳ sản phẩm nào có thể thỏa mãn nhu cầu tiêu dùng của con người đều được gọi là hàng hóa.",
        "answer": false,
        "explanation": "Vì một sản phẩm thỏa mãn nhu cầu con người chỉ mang giá trị sử dụng, cần qua mua bán trao đổi mới là hàng hóa."
      },
      {
        "id": "c2_q8",
        "chapter": 2,
        "num": 8,
        "question": "Tất cả những gì con người tiêu dùng hiện nay đều là hàng hóa.",
        "answer": false,
        "explanation": "Vì có những thứ tiêu dùng không phải hàng hóa như không khí, nước..., sản phẩm của tự cung tự cấp."
      },
      {
        "id": "c2_q9",
        "chapter": 2,
        "num": 9,
        "question": "Bất kỳ sản phẩm nào có giá trị sử dụng cũng đều là hàng hóa.",
        "answer": false,
        "explanation": "Vì phải thông qua trao đổi, buôn bán."
      },
      {
        "id": "c2_q10",
        "chapter": 2,
        "num": 10,
        "question": "Bất kỳ hàng hóa nào cũng có 2 thuộc tính là giá trị sử dụng và giá cả.",
        "answer": false,
        "explanation": "Vì 2 thuộc tính là giá trị sử dụng và giá trị."
      },
      {
        "id": "c2_q11",
        "chapter": 2,
        "num": 11,
        "question": "Giá cả và giá trị trao đổi đều là các thuộc tính của hàng hóa.",
        "answer": false,
        "explanation": "Vì giá cả và giá trị trao đổi là hình thức bên ngoài của giá trị (hàng hóa có 2 thuộc tính là giá trị sử dụng và giá trị)."
      },
      {
        "id": "c2_q12",
        "chapter": 2,
        "num": 12,
        "question": "Giá trị trao đổi và giá cả đều là các biểu hiện của giá trị.",
        "answer": true,
        "explanation": "Vì giá trị trao đổi là hình thức biểu hiện bên ngoài của giá trị; giá cả là hình thức biểu hiện bằng tiền của giá trị."
      },
      {
        "id": "c2_q13",
        "chapter": 2,
        "num": 13,
        "question": "Giá trị trao đổi là biểu hiện bằng tiền của giá trị và giá cả là biểu hiện bằng số lượng hàng hóa của giá trị.",
        "answer": false,
        "explanation": "Vì giá trị trao đổi là biểu hiện bằng số lượng; giá cả là biểu hiện bằng tiền (ngược lại)."
      },
      {
        "id": "c2_q14",
        "chapter": 2,
        "num": 14,
        "question": "Giá trị trao đổi là số tiền bán hàng hóa đó.",
        "answer": false,
        "explanation": "Vì số tiền bán hàng hóa đó là giá cả."
      },
      {
        "id": "c2_q15",
        "chapter": 2,
        "num": 15,
        "question": "Hàng hóa có giá trị sử dụng càng nhiều thì hàng hóa đó càng có nhiều giá trị.",
        "answer": false,
        "explanation": "Vì giá trị của hàng hóa được đo lường bằng thời gian lao động cần thiết để sản xuất ra hàng hóa đó."
      },
      {
        "id": "c2_q16",
        "chapter": 2,
        "num": 16,
        "question": "Sở dĩ hàng hóa có hai thuộc tính là giá trị sử dụng và giá trị là do có 2 loại lao động tạo ra, đó là lao động cụ thể và lao động trừu tượng.",
        "answer": false,
        "explanation": "Vì lao động cụ thể và lao động trừu tượng là tính 2 mặt của lao động sản xuất hàng hóa."
      },
      {
        "id": "c2_q17",
        "chapter": 2,
        "num": 17,
        "question": "Lao động cụ thể và lao động trừu tượng là 2 loại lao động khác nhau của lao động sản xuất hàng hóa.",
        "answer": false,
        "explanation": "Vì là 2 mặt đối lập trong cùng 1 hoạt động sản xuất hàng hóa."
      },
      {
        "id": "c2_q18",
        "chapter": 2,
        "num": 18,
        "question": "Lao động cụ thể và lao động trừu tượng đều là phạm trù vĩnh viễn.",
        "answer": false,
        "explanation": "Vì lao động trừu tượng là phạm trù lịch sử chỉ tồn tại trong sản xuất hàng hóa để phục vụ việc quy đổi trao đổi."
      },
      {
        "id": "c2_q19",
        "chapter": 2,
        "num": 19,
        "question": "Lao động cụ thể là phạm trù vĩnh viễn và lao động trừu tượng là phạm trù lịch sử.",
        "answer": true,
        "explanation": "Vì lao động cụ thể gắn liền với tạo ra giá trị sử dụng nên phạm trù vĩnh viễn, còn lao động trừu tượng gắn liền với tạo ra giá trị hàng hóa nên phạm trù lịch sử."
      },
      {
        "id": "c2_q20",
        "chapter": 2,
        "num": 20,
        "question": "Lao động cụ thể và lao động trừu tượng đều tồn tại trong mọi nền sản xuất.",
        "answer": false,
        "explanation": "Vì lao động trừu tượng chỉ tồn tại trong nền sản xuất hàng hóa."
      },
      {
        "id": "c2_q21",
        "chapter": 2,
        "num": 21,
        "question": "Lao động cụ thể là nguồn gốc duy nhất tạo ra giá trị sử dụng của hàng hóa.",
        "answer": false,
        "explanation": "Vì giá trị sử dụng của hàng hóa do 2 yếu tố cấu thành: lao động cụ thể và vật chất của tự nhiên."
      },
      {
        "id": "c2_q22",
        "chapter": 2,
        "num": 22,
        "question": "Trên thị trường, giá trị của một loại hàng hóa nào đó (giá trị xã hội) sẽ do thời gian lao động cá biệt (hao phí lao động cá biệt) quyết định.",
        "answer": false,
        "explanation": "Vì được quyết định bởi thời gian lao động cần thiết."
      },
      {
        "id": "c2_q23",
        "chapter": 2,
        "num": 23,
        "question": "Giá trị cá biệt là giá trị của hàng hóa được hình thành bởi thời gian lao động xã hội.",
        "answer": false,
        "explanation": "Vì được hình thành bởi thời gian lao động cá biệt."
      },
      {
        "id": "c2_q24",
        "chapter": 2,
        "num": 24,
        "question": "Năng suất lao động và cường độ lao động đều có tác động như nhau đến lượng giá trị đơn vị hàng hóa và lượng giá trị tổng đơn vị hàng hóa.",
        "answer": false,
        "explanation": "Vì tác động khác nhau: Tăng năng suất giảm giá trị của một đơn vị hàng hóa, lượng giá trị tổng đơn vị hàng hóa không đổi; Tăng cường độ lao động làm tăng lượng giá trị tổng đơn vị hàng hóa, lượng giá trị đơn vị hàng không đổi.",
        "showGTable": true
      },
      {
        "id": "c2_q25",
        "chapter": 2,
        "num": 25,
        "question": "Kéo dài thời gian lao động và tăng cường độ lao động đều có tác động như nhau đến lượng giá trị hàng hóa.",
        "answer": true,
        "explanation": "Vì cả 2 đều làm tăng tổng hao phí trong một chu kỳ.",
        "showGTable": true
      },
      {
        "id": "c2_q26",
        "chapter": 2,
        "num": 26,
        "question": "Việc kéo dài thời gian lao động sẽ làm cho lượng giá trị một đơn vị hàng hóa giảm xuống.",
        "answer": false,
        "explanation": "Vì việc kéo dài thời gian lao động làm tổng lượng giá trị hàng hóa tăng lên còn lượng giá trị một đơn vị không đổi.",
        "showGTable": true
      },
      {
        "id": "c2_q27",
        "chapter": 2,
        "num": 27,
        "question": "Việc kéo dài thời gian lao động sẽ làm cho lượng giá trị tổng đơn vị hàng hóa giảm xuống.",
        "answer": false,
        "explanation": "Vì việc kéo dài thời gian lao động sẽ làm cho lượng giá trị tổng đơn vị hàng hóa tăng lên.",
        "showGTable": true
      },
      {
        "id": "c2_q28",
        "chapter": 2,
        "num": 28,
        "question": "Năng suất lao động tăng sẽ làm cho lượng giá trị đơn vị hàng hóa giảm xuống, đồng thời làm cho lượng giá trị tổng đơn vị hàng hóa cũng giảm theo.",
        "answer": false,
        "explanation": "Khi năng suất lao động tăng thì lượng giá trị tổng đơn vị hàng hóa không đổi.",
        "showGTable": true
      },
      {
        "id": "c2_q29",
        "chapter": 2,
        "num": 29,
        "question": "Cường độ lao động tăng lên không làm cho lượng giá trị đơn vị hàng hóa thay đổi, do đó không làm thay đổi lượng giá trị tổng đơn vị hàng hóa.",
        "answer": false,
        "explanation": "Vì cường độ lao động tăng thì lượng giá trị tổng đơn vị hàng hóa cũng tăng.",
        "showGTable": true
      },
      {
        "id": "c2_q30",
        "chapter": 2,
        "num": 30,
        "question": "Tất cả lao động trong nền kinh tế hiện nay đều là lao động phức tạp.",
        "answer": false,
        "explanation": "Vì còn lao động giản đơn."
      },
      {
        "id": "c2_q31",
        "chapter": 2,
        "num": 31,
        "question": "Chỉ có lao động phức tạp mới có tính 2 mặt là lao động cụ thể và lao động trừu tượng.",
        "answer": false,
        "explanation": "Vì bất kỳ lao động nào cũng có tính 2 mặt."
      },
      {
        "id": "c2_q32",
        "chapter": 2,
        "num": 32,
        "question": "Tất cả các lao động trong nền kinh tế hiện nay đều tạo ra giá trị như nhau.",
        "answer": false,
        "explanation": "Vì trong cùng 1 thời gian, lao động phức tạp tạo ra được lượng giá trị lớn hơn so với lao động giản đơn."
      },
      {
        "id": "c2_q33",
        "chapter": 2,
        "num": 33,
        "question": "Tiền tệ được tách ra làm vật ngang giá chung cho các loại hàng hóa khác nên nó không còn là hàng hóa nữa.",
        "answer": false,
        "explanation": "Vì tiền tệ về bản chất là một loại hàng hóa đặc biệt."
      },
      {
        "id": "c2_q34",
        "chapter": 2,
        "num": 34,
        "question": "Nếu tiền tệ không xuất hiện thì con người không thể thực hiện trao đổi mua bán với nhau được.",
        "answer": false,
        "explanation": "Vì trước khi tiền tệ xuất hiện con người đã thực hiện trao đổi dưới hình thái hàng hóa đổi lấy hàng hóa. Tiền tệ ra đời chỉ giúp việc trao đổi diễn ra thuận tiện."
      },
      {
        "id": "c2_q35",
        "chapter": 2,
        "num": 35,
        "question": "Trong hình thái tiền tệ của giá trị thì giá trị của một loại hàng hóa này được biểu hiện thông qua giá trị của nhiều loại hàng hóa khác nhau.",
        "answer": false,
        "explanation": "Vì ở hình thái tiền tệ, giá trị hàng hóa được biểu hiện qua một hàng hóa làm tiền (vật ngang giá chung), không phải qua nhiều hàng hóa khác nhau."
      },
      {
        "id": "c2_q36",
        "chapter": 2,
        "num": 36,
        "question": "Giá trị của một hàng hóa khi được biểu hiện dưới dạng một số tiền nhất định thì được gọi là giá trị trao đổi.",
        "answer": false,
        "explanation": "Vì giá trị của hàng hóa được biểu diễn bằng tiền được gọi là giá cả hàng hóa."
      },
      {
        "id": "c2_q37",
        "chapter": 2,
        "num": 37,
        "question": "Tiền mà con người sử dụng hiện nay đều là tiền có đầy đủ giá trị.",
        "answer": false,
        "explanation": "Vì tiền mà con người sử dụng hiện nay là tiền ký hiệu giá trị, không có giá trị nội tại."
      },
      {
        "id": "c2_q38",
        "chapter": 2,
        "num": 38,
        "question": "Tất cả các loại tiền đều có thể thực hiện đầy đủ các chức năng của tiền tệ.",
        "answer": false,
        "explanation": "Vì tiền giấy hay tiền ký hiệu giá trị không thể thực hiện chức năng cất giữ."
      },
      {
        "id": "c2_q39",
        "chapter": 2,
        "num": 39,
        "question": "Tiền vàng và tiền ký hiệu giá trị giống nhau ở chỗ đều có thể thực hiện chức năng giá trị và chức năng lưu thông.",
        "answer": false,
        "explanation": "Vì tiền ký hiệu giá trị không có giá trị nội tại nên không thể thực hiện chức năng giá trị như tiền vàng."
      },
      {
        "id": "c2_q40",
        "chapter": 2,
        "num": 40,
        "question": "Tiền vàng và tiền ký hiệu giá trị giống nhau ở chỗ đều có thể thực hiện chức năng lưu thông và thanh toán.",
        "answer": true,
        "explanation": "Vì cả 2 đều được xã hội thừa nhận."
      },
      {
        "id": "c2_q41",
        "chapter": 2,
        "num": 41,
        "question": "Nhà nước là cơ quan phát hành tiền giấy, do đó nhà nước có quyền phát hành tiền thoải mái.",
        "answer": false,
        "explanation": "Vì việc phát hành tiền giấy phải tuân theo quy luật lưu thông tiền tệ."
      },
      {
        "id": "c2_q42",
        "chapter": 2,
        "num": 42,
        "question": "Nền kinh tế thị trường là nền kinh tế tối ưu nên nền kinh tế này chỉ có ưu thế, do đó không cần có sự can thiệp của nhà nước vào nền kinh tế.",
        "answer": false,
        "explanation": "Vì nền kinh tế thị trường luôn tiềm ẩn nguy cơ phát sinh nên cần có sự can thiệp của nhà nước để điều tiết."
      },
      {
        "id": "c2_q43",
        "chapter": 2,
        "num": 43,
        "question": "Bất kỳ loại hàng hóa nào cũng có thể cất trữ được.",
        "answer": false,
        "explanation": "Vì một số hàng hóa đặc biệt không thể cất trữ như điện, hàng hóa mau hỏng,..."
      },
      {
        "id": "c2_q44",
        "chapter": 2,
        "num": 44,
        "question": "Quá trình tiêu dùng của bất kỳ loại hàng hóa nào cũng luôn xảy ra sau quá trình sản xuất ra các loại hàng hóa đó.",
        "answer": false,
        "explanation": "Vì đối với hàng hóa dịch vụ quá trình tiêu dùng và sản xuất diễn ra đồng thời."
      },
      {
        "id": "c2_q45",
        "chapter": 2,
        "num": 45,
        "question": "Chỉ có hàng hóa hữu hình thì giá trị mới được hình thành từ hao phí lao động của người sản xuất.",
        "answer": false,
        "explanation": "Vì hàng hóa vô hình cũng có giá trị, được hình thành từ hao phí lao động của người sản xuất."
      },
      {
        "id": "c2_q46",
        "chapter": 2,
        "num": 46,
        "question": "Cũng giống như các hàng hóa khác, ở Việt Nam, khi mua bán đất đai, người mua mua được cả quyền sử dụng và quyền sở hữu.",
        "answer": false,
        "explanation": "Vì ở Việt Nam người mua chỉ mua được quyền sử dụng còn quyền sở hữu thuộc về Nhà nước."
      },
      {
        "id": "c2_q47",
        "chapter": 2,
        "num": 47,
        "question": "Giá cả của đất đai chỉ phụ thuộc vào hao phí lao động tạo ra đất đai đó.",
        "answer": false,
        "explanation": "Vì đất đai tự nhiên không do lao động tạo ra mà phụ thuộc vào mức sinh lợi và tỷ suất lợi tức ngân hàng."
      },
      {
        "id": "c2_q48",
        "chapter": 2,
        "num": 48,
        "question": "Vì là một loại hàng hóa đặc biệt, giá cả của đất đai được quyết định bởi vị trí, mức độ tập trung dân cư, sự đầu cơ...",
        "answer": true,
        "explanation": "Vì đất đai là hàng hóa đặc biệt nên không dựa trên giá trị lao động mà được quyết định bởi vị trí, sự khan hiếm,..."
      },
      {
        "id": "c2_q49",
        "chapter": 2,
        "num": 49,
        "question": "Giá cả của đất đai không được quyết định bởi giá trị của đất đai, do đó đất đai không có giá trị mà chỉ có giá cả.",
        "answer": true,
        "explanation": "Vì đất đai không dựa vào giá trị lao động nên không có giá trị, nhưng vì có thể mua bán, chuyển nhượng và sinh lợi nên nó vẫn có giá cả."
      },
      {
        "id": "c2_q50",
        "chapter": 2,
        "num": 50,
        "question": "Theo yêu cầu của quy luật giá trị, trong trao đổi phải dựa trên nguyên tắc ngang giá, ngang giá ở đây có nghĩa là những người tham gia trao đổi phải bù đắp toàn bộ hao phí lao động cá biệt để tạo ra hàng hóa cho nhau.",
        "answer": false,
        "explanation": "Vì nguyên tắc ngang giá dựa trên hao phí lao động xã hội cần thiết."
      },
      {
        "id": "c2_q51",
        "chapter": 2,
        "num": 51,
        "question": "Theo yêu cầu của quy luật giá trị, trong trao đổi phải dựa trên nguyên tắc ngang giá, ngang giá ở đây có nghĩa là dựa trên việc bù đắp toàn bộ hao phí lao động cá biệt dựa trên cơ sở của hao phí lao động xã hội.",
        "answer": true,
        "explanation": "Vì trao đổi lấy hao phí lao động xã hội làm thước đo chung buộc hao phí lao động cá biệt phải điều chỉnh."
      },
      {
        "id": "c2_q52",
        "chapter": 2,
        "num": 52,
        "question": "Quy luật giá trị là quy luật chỉ chi phối sản xuất hàng hóa giản đơn mà thôi.",
        "answer": false,
        "explanation": "Vì quy luật giá trị là quy luật chi phối mọi nền sản xuất hàng hóa."
      },
      {
        "id": "c2_q53",
        "chapter": 2,
        "num": 53,
        "question": "Giá trị cá biệt của hàng hóa được hình thành từ hao phí lao động cá biệt.",
        "answer": true,
        "explanation": "Vì giá trị cá biệt là hao phí lao động thực tế của từng nhà sản xuất riêng lẻ."
      },
      {
        "id": "c2_q54",
        "chapter": 2,
        "num": 54,
        "question": "Giá trị xã hội của hàng hóa được hình thành từ hao phí lao động xã hội.",
        "answer": true,
        "explanation": "Vì giá trị xã hội của hàng hóa do hao phí lao động xã hội cần thiết quyết định."
      },
      {
        "id": "c2_q55",
        "chapter": 2,
        "num": 55,
        "question": "Theo quy luật giá trị, giá cả sẽ biến động xoay quanh giá trị trao đổi của hàng hóa đó.",
        "answer": false,
        "explanation": "Vì theo quy luật giá trị, giá cả sẽ biến động xoay quanh giá trị của hàng hóa."
      },
      {
        "id": "c2_q56",
        "chapter": 2,
        "num": 56,
        "question": "Theo quy luật giá trị, giá cả và giá trị trao đổi sẽ biến động xoay quanh giá trị của hàng hóa đó.",
        "answer": true,
        "explanation": "Vì giá trị là gốc; giá cả và giá trị trao đổi là hình thức biểu diễn bên ngoài nên chúng luôn biến động xoay quanh giá trị."
      },
      {
        "id": "c2_q57",
        "chapter": 2,
        "num": 57,
        "question": "Sự biến động của giá xoay quanh giá trị là do sự tác động của cung cầu.",
        "answer": true,
        "explanation": "Vì quan hệ cung - cầu thay đổi làm giá cả thị trường biến động và dao động lên xuống quanh trục giá trị."
      },
      {
        "id": "c2_q58",
        "chapter": 2,
        "num": 58,
        "question": "Quy luật cung – cầu ảnh hưởng đến giá cả cũng như giá trị của hàng hóa.",
        "answer": false,
        "explanation": "Vì quy luật cung - cầu chỉ ảnh hưởng đến giá cả thị trường không làm thay đổi bản chất giá trị của hàng hóa."
      },
      {
        "id": "c2_q59",
        "chapter": 2,
        "num": 59,
        "question": "Giá cả hàng hóa chỉ bị ảnh hưởng bởi giá trị của hàng hóa đó.",
        "answer": false,
        "explanation": "Vì giá cả hàng hóa còn bị ảnh hưởng bởi quan hệ cung - cầu, giá trị đồng tiền, cạnh tranh."
      },
      {
        "id": "c2_q60",
        "chapter": 2,
        "num": 60,
        "question": "Tại bất kỳ thời điểm nào của nền kinh tế, giá cả luôn bằng giá trị.",
        "answer": false,
        "explanation": "Vì dưới tác động của cung cầu và cạnh tranh giá cả thường xuyên lệch so với giá trị. Chỉ bằng nhau khi cung bằng cầu."
      },
      {
        "id": "c2_q61",
        "chapter": 2,
        "num": 61,
        "question": "Quy luật giá trị chỉ tác động trong nền sản xuất hàng hóa trước tư bản (sản xuất hàng hóa giản đơn).",
        "answer": false,
        "explanation": "Vì quy luật giá trị tác động xuyên suốt ở tất cả các giai đoạn phát triển của sản xuất hàng hóa."
      },
      {
        "id": "c2_q62",
        "chapter": 2,
        "num": 62,
        "question": "Theo quy luật lưu thông tiền tệ, lượng tiền phát hành trong nền kinh tế chỉ phụ thuộc vào tổng giá cả các loại hàng hóa được đem ra mua bán trong nền kinh tế.",
        "answer": false,
        "explanation": "Vì lượng tiền cần thiết cho lưu thông phụ thuộc vào 3 yếu tố: tổng giá cả hàng hóa, các thanh toán đến kỳ, tốc độ lưu thông trung bình của đồng tiền."
      },
      {
        "id": "c2_q63",
        "chapter": 2,
        "num": 63,
        "question": "Việc phát hành tiền trong nền kinh tế sẽ bị phụ thuộc vào mức độ cạnh tranh trong nền kinh tế.",
        "answer": false,
        "explanation": "Vì việc phát hành tiền trong nền kinh tế phụ thuộc vào các thông số kinh tế vĩ mô của quy luật lưu thông tiền tệ."
      },
      {
        "id": "c2_q64",
        "chapter": 2,
        "num": 64,
        "question": "Thị trường có vai trò chỉ là nơi thừa nhận giá trị của hàng hóa mà thôi.",
        "answer": false,
        "explanation": "Vì thị trường còn có vai trò: cung cấp thông tin, nơi thực hiện giá trị, điều tiết sản xuất, tiêu dùng."
      },
      {
        "id": "c2_q65",
        "chapter": 2,
        "num": 65,
        "question": "Thị trường có vai trò là nơi thực hiện giá trị của hàng hóa.",
        "answer": true,
        "explanation": "Vì thông qua mua bán trên thị trường hàng hóa đổi thành tiền giúp người sản xuất thực hiện được giá trị của hàng hóa đó."
      },
      {
        "id": "c2_q66",
        "chapter": 2,
        "num": 66,
        "question": "Trên thị trường, các doanh nghiệp chỉ đối mặt với sự cạnh tranh trong nội bộ ngành mà thôi.",
        "answer": false,
        "explanation": "Vì các doanh nghiệp còn phải cạnh tranh giữa các ngành."
      },
      {
        "id": "c2_q67",
        "chapter": 2,
        "num": 67,
        "question": "Cạnh tranh sẽ thúc đẩy lực lượng sản xuất phát triển nên nó không có tác động tiêu cực.",
        "answer": false,
        "explanation": "Vì cạnh tranh có tính 2 mặt."
      },
      {
        "id": "c2_q68",
        "chapter": 2,
        "num": 68,
        "question": "Các chủ thể chính tham gia thị trường bao gồm người sản xuất, người tiêu dùng và nhà nước.",
        "answer": true,
        "explanation": "Vì đây là 3 khối chủ thể cơ bản đóng vai trò cốt lõi trực tiếp cấu thành và vận hành nền kinh tế thị trường."
      },
      {
        "id": "c2_q69",
        "chapter": 2,
        "num": 69,
        "question": "Nhà nước chính là chủ thể đóng vai trò quyết định trong nền kinh tế (sản xuất cái gì, như thế nào, cho ai).",
        "answer": false,
        "explanation": "Vì nhà nước chỉ đóng vai trò quản lý vĩ mô, định hướng và kiến tạo môi trường."
      },
      {
        "id": "c2_q70",
        "chapter": 2,
        "num": 70,
        "question": "Cũng như các chủ thể khác, nhà nước tham gia vào nền kinh tế với mục tiêu duy nhất là lợi ích kinh tế.",
        "answer": false,
        "explanation": "Vì nhà nước tham gia nhằm ổn định vĩ mô, khắc phục thất bại, đảm bảo công bằng."
      }
    ]
  },
  {
    "id": 3,
    "shortTitle": "Chương 3",
    "title": "Chương 3: Giá trị thặng dư trong nền kinh tế thị trường",
    "questions": [
      {
        "id": "c3_q1",
        "chapter": 3,
        "num": 1,
        "question": "Tất cả tiền lưu thông trong nền kinh tế hiện nay đều là tư bản.",
        "answer": false,
        "explanation": "Vì tiền lưu thông hàng hóa giản đơn được sử dụng với mục đích giá trị sử dụng."
      },
      {
        "id": "c3_q2",
        "chapter": 3,
        "num": 2,
        "question": "Mọi tư bản trong nền kinh tế đều vận động theo công thức H – T – H'.",
        "answer": false,
        "explanation": "Vì công thức vận động của tư bản là T - H - T'."
      },
      {
        "id": "c3_q3",
        "chapter": 3,
        "num": 3,
        "question": "Mọi sự lưu thông của tiền trong nền kinh tế hiện nay đều là sự lưu thông không có giới hạn.",
        "answer": false,
        "explanation": "Vì sự lưu thông của tiền trong hàng hóa giản đơn là có giới hạn."
      },
      {
        "id": "c3_q4",
        "chapter": 3,
        "num": 4,
        "question": "Tất cả tiền trong nền kinh tế hiện nay đều được sử dụng với mục đích tạo ra giá trị tăng thêm (giá trị thặng dư).",
        "answer": false,
        "explanation": "Vì một phần tiền vẫn được sử dụng với mục đích lưu thông hàng hóa giản đơn với mục đích thỏa mãn nhu cầu tiêu dùng."
      },
      {
        "id": "c3_q5",
        "chapter": 3,
        "num": 5,
        "question": "Hàng hóa sức lao động xuất hiện cùng với sự xuất hiện của sản xuất hàng hóa.",
        "answer": false,
        "explanation": "Vì sản xuất hàng hóa ra đời từ rất sớm còn hàng hóa sức lao động ra đời từ thời kỳ tư bản trở về sau."
      },
      {
        "id": "c3_q6",
        "chapter": 3,
        "num": 6,
        "question": "Chỉ cần con người được tự do thân thể, sức lao động sẽ trở thành hàng hóa trong nền kinh tế.",
        "answer": false,
        "explanation": "Vì nếu có tư liệu sản xuất thì họ sẽ tự sản xuất hàng hóa chứ không bán sức lao động."
      },
      {
        "id": "c3_q7",
        "chapter": 3,
        "num": 7,
        "question": "Lao động là một loại hàng hóa đặc biệt.",
        "answer": false,
        "explanation": "Vì sức lao động mới là hàng hóa đặc biệt."
      },
      {
        "id": "c3_q8",
        "chapter": 3,
        "num": 8,
        "question": "Sức lao động là một loại hàng hóa đặc biệt vì khi sử dụng nó có thể tạo ra giá trị mới lớn hơn giá trị sức lao động (tiền công).",
        "answer": true,
        "explanation": "Vì sức lao động là hàng hóa đặc biệt và khi sử dụng tạo ra giá trị mới lớn hơn giá trị sức lao động."
      },
      {
        "id": "c3_q9",
        "chapter": 3,
        "num": 9,
        "question": "Tiền công là giá cả của lao động.",
        "answer": false,
        "explanation": "Vì tiền công là giá cả của sức lao động."
      },
      {
        "id": "c3_q10",
        "chapter": 3,
        "num": 10,
        "question": "Giá trị của sức lao động được tính thông qua giá trị của các tư liệu sinh hoạt mà người lao động tiêu dùng để phục hồi sức lao động (cả vật chất lẫn tinh thần).",
        "answer": true,
        "explanation": "Vì giá trị hàng hóa sức lao động được tính gián tiếp thông qua giá trị của toàn bộ tư liệu sinh hoạt cần thiết để phục hồi sức lao động."
      },
      {
        "id": "c3_q11",
        "chapter": 3,
        "num": 11,
        "question": "Sức lao động là loại hàng hóa đặc biệt vì giá trị sử dụng của nó có đặc điểm đặc biệt là nguồn gốc sinh thêm giá trị.",
        "answer": true,
        "explanation": "Vì giá trị sử dụng hàng hóa sức lao động là tạo ra giá trị."
      },
      {
        "id": "c3_q12",
        "chapter": 3,
        "num": 12,
        "question": "Do mục đích của sản xuất tư bản là giá trị thặng dư, do đó giá trị thặng dư phải lớn hơn tiền công mà công nhân nhận được.",
        "answer": false,
        "explanation": "Vì mục đích là giá trị thặng dư lớn nhất, nhưng có thể lớn hơn, nhỏ hơn hoặc bằng tiền công mà công nhân nhận được tùy thuộc vào trình độ bóc lột."
      },
      {
        "id": "c3_q13",
        "chapter": 3,
        "num": 13,
        "question": "Do mục đích của sản xuất tư bản là giá trị thặng dư, do đó thời gian lao động thặng dư phải lớn hơn thời gian lao động tất yếu.",
        "answer": false,
        "explanation": "Vì thời gian lao động thặng dư có thể lớn hơn, nhỏ hơn, hoặc bằng thời gian lao động tất yếu tùy thuộc vào tỷ suất giá trị thặng dư."
      },
      {
        "id": "c3_q14",
        "chapter": 3,
        "num": 14,
        "question": "Do mục đích của sản xuất tư bản là giá trị thặng dư, do đó thời gian lao động thặng dư phải lớn hơn thời gian lao động.",
        "answer": false,
        "explanation": "Vì thời gian lao động thặng dư luôn nhỏ hơn thời gian lao động."
      },
      {
        "id": "c3_q15",
        "chapter": 3,
        "num": 15,
        "question": "Tư bản bất biến là bộ phận tư bản sẽ tồn tại dưới dạng tư liệu sản xuất và tiền lương.",
        "answer": false,
        "explanation": "Vì tư bản bất biến là bộ phận tư bản sẽ tồn tại dưới dạng tư liệu sản xuất."
      },
      {
        "id": "c3_q16",
        "chapter": 3,
        "num": 16,
        "question": "Căn cứ phân chia tư bản thành bất biến và khả biến là căn cứ vào vai trò của các bộ phận tư bản trong việc tạo ra giá trị thặng dư.",
        "answer": true,
        "explanation": "Vì tư bản bất biến là điều kiện gián tiếp; tư bản khả biến là điều kiện trực tiếp sinh ra giá trị thặng dư."
      },
      {
        "id": "c3_q17",
        "chapter": 3,
        "num": 17,
        "question": "Tư bản khả biến là nguồn gốc tạo ra giá trị thặng dư nên tư bản bất biến không có vai trò gì trong việc tạo ra giá trị thặng dư.",
        "answer": false,
        "explanation": "Vì tư bản bất biến có vai trò gián tiếp, là môi trường tạo ra giá trị thặng dư."
      },
      {
        "id": "c3_q18",
        "chapter": 3,
        "num": 18,
        "question": "Căn cứ phân chia tư bản thành bất biến và khả biến là căn cứ vào quy mô của các loại tư bản.",
        "answer": false,
        "explanation": "Vì căn cứ phân chia tư bản thành bất biến và khả biến dựa vào vai trò của các loại tư bản."
      },
      {
        "id": "c3_q19",
        "chapter": 3,
        "num": 19,
        "question": "Tư bản bất biến và tư bản khả biến có vai trò như nhau trong việc tạo ra giá trị thặng dư.",
        "answer": false,
        "explanation": "Tư bản bất biến có vai trò gián tiếp còn tư bản khả biến có vai trò trực tiếp trong việc tạo ra giá trị thặng dư."
      },
      {
        "id": "c3_q20",
        "chapter": 3,
        "num": 20,
        "question": "Giá trị mới là 1 phần giá trị do công nhân làm thuê tạo ra.",
        "answer": false,
        "explanation": "Vì giá trị mới là toàn bộ giá trị do công nhân tạo ra."
      },
      {
        "id": "c3_q21",
        "chapter": 3,
        "num": 21,
        "question": "Giá trị mới là một phần của giá trị hàng hóa.",
        "answer": true,
        "explanation": "Vì giá trị hàng hóa gồm giá trị cũ và giá trị mới."
      },
      {
        "id": "c3_q22",
        "chapter": 3,
        "num": 22,
        "question": "Giá trị mới lớn hơn giá trị hàng hóa.",
        "answer": false,
        "explanation": "Vì giá trị mới là một phần của giá trị hàng hóa nên giá trị mới nhỏ hơn giá trị hàng hóa."
      },
      {
        "id": "c3_q23",
        "chapter": 3,
        "num": 23,
        "question": "Giá trị hàng hóa được tính bằng tổng giá trị cũ được lao động trừu tượng chuyển hóa vào hàng hóa đó.",
        "answer": false,
        "explanation": "Vì giá trị hàng hóa được tính bằng tổng giá trị cũ và giá trị mới."
      },
      {
        "id": "c3_q24",
        "chapter": 3,
        "num": 24,
        "question": "Tuần hoàn của tư bản thể hiện cả mặt lượng và mặt chất của sự vận động của tư bản.",
        "answer": false,
        "explanation": "Vì tuần hoàn của tư bản thể hiện mặt chất còn chu chuyển tư bản thể hiện mặt lượng của sự vận động của tư bản."
      },
      {
        "id": "c3_q25",
        "chapter": 3,
        "num": 25,
        "question": "Chu chuyển tư bản thể hiện cả mặt lượng và chất của quá trình vận động của tư bản.",
        "answer": false,
        "explanation": "Vì chu chuyển tư bản thể hiện mặt lượng của quá trình vận động của tư bản."
      },
      {
        "id": "c3_q26",
        "chapter": 3,
        "num": 26,
        "question": "Trong quá trình tuần hoàn, tư bản lần lượt xuất hiện dưới các dạng: TBSX, TBHH, TBTT.",
        "answer": false,
        "explanation": "Vì thứ tự đúng là TBTT, TBSX, TBHH."
      },
      {
        "id": "c3_q27",
        "chapter": 3,
        "num": 27,
        "question": "Thứ tự các giai đoạn tuần hoàn của tư bản là: mua các yếu tố sản xuất, thực hiện giá trị thặng dư và sản xuất ra giá trị thặng dư.",
        "answer": false,
        "explanation": "Vì thứ tự đúng là mua các yếu tố sản xuất, sản xuất ra giá trị thặng dư và thực hiện giá trị thặng dư."
      },
      {
        "id": "c3_q28",
        "chapter": 3,
        "num": 28,
        "question": "Việc rút ngắn thời gian chu chuyển của tư bản sẽ giúp cho nhà đầu tư thu được nhiều thặng dư hơn trong một năm.",
        "answer": true,
        "explanation": "Vì khi rút ngắn thời gian chu chuyển, tốc độ chu chuyển tăng sẽ làm tăng khối lượng giá trị thặng dư trong một năm."
      },
      {
        "id": "c3_q29",
        "chapter": 3,
        "num": 29,
        "question": "Tốc độ chu chuyển tăng lên hay giảm xuống cũng không ảnh hưởng gì đến lượng thặng dư thu được trong mỗi chu kỳ đầu tư nhưng sẽ ảnh hưởng đến tổng giá trị thặng dư thu được trong một năm (trong điều kiện các yếu tố khác còn lại là không đổi).",
        "answer": true,
        "explanation": "Vì tốc độ chu chuyển của tư bản không làm thay đổi lượng thặng dư sinh ra trong một vòng quay đơn lẻ, nhưng nó quyết định số lần quay vòng trong năm, từ đó làm thay đổi tổng lượng thặng dư thu được của cả năm."
      },
      {
        "id": "c3_q30",
        "chapter": 3,
        "num": 30,
        "question": "Mọi tư bản đều có thể phân chia thành tư bản cố định và tư bản lưu động.",
        "answer": false,
        "explanation": "Vì chỉ có tư bản sản xuất mới phân chia thành tư bản cố định và tư bản lưu động."
      },
      {
        "id": "c3_q31",
        "chapter": 3,
        "num": 31,
        "question": "Tư bản cố định bao gồm toàn bộ tư liệu sản xuất và tiền lương.",
        "answer": false,
        "explanation": "Vì chỉ bao gồm một phần tư liệu sản xuất."
      },
      {
        "id": "c3_q32",
        "chapter": 3,
        "num": 32,
        "question": "Tư bản cố định và tư bản lưu động đều bị hao mòn trong quá trình sử dụng.",
        "answer": false,
        "explanation": "Vì chỉ có tư bản cố định mới bị hao mòn trong quá trình sử dụng, tư bản lưu động được tiêu dùng hoàn toàn nên không bị hao mòn."
      },
      {
        "id": "c3_q33",
        "chapter": 3,
        "num": 33,
        "question": "Tư bản cố định và tư bản lưu động đều có sự chu chuyển giống nhau.",
        "answer": false,
        "explanation": "Vì tư bản cố định chu chuyển từng phần, tư bản lưu động chu chuyển một lần."
      },
      {
        "id": "c3_q34",
        "chapter": 3,
        "num": 34,
        "question": "Tư bản cố định chỉ bị hao mòn vật chất trong quá trình sử dụng.",
        "answer": false,
        "explanation": "Vì tư bản cố định bị hao mòn vật chất và giá trị trong quá trình sử dụng."
      },
      {
        "id": "c3_q35",
        "chapter": 3,
        "num": 35,
        "question": "Trong quá trình sử dụng, tư bản cố định bị hao mòn về mặt giá trị nhưng hiện vật là không đổi.",
        "answer": false,
        "explanation": "Vì trong quá trình sử dụng tư bản cố định hao mòn về giá trị và vật chất."
      },
      {
        "id": "c3_q36",
        "chapter": 3,
        "num": 36,
        "question": "Giá trị thặng dư tương đối và tuyệt đối đều được tạo ra nhờ kéo dài thời gian lao động.",
        "answer": false,
        "explanation": "Vì giá trị thặng dư tuyệt đối được tạo ra nhờ kéo dài thời gian lao động, giá trị thặng dư tương đối được tạo ra nhờ tăng năng suất lao động xã hội."
      },
      {
        "id": "c3_q37",
        "chapter": 3,
        "num": 37,
        "question": "Giá trị thặng dư tương đối và tuyệt đối giống nhau ở chỗ đều làm cho thời gian lao động tất yếu bị rút ngắn.",
        "answer": false,
        "explanation": "Vì giá trị thặng dư tương đối mới rút ngắn thời gian lao động tất yếu còn giá trị thặng dư tuyệt đối không làm thay đổi thời gian lao động tất yếu."
      },
      {
        "id": "c3_q38",
        "chapter": 3,
        "num": 38,
        "question": "Giá trị thặng dư tương đối và tuyệt đối giống nhau ở chỗ đều làm cho thời gian lao động thặng dư tăng lên.",
        "answer": true,
        "explanation": "Vì bản chất của hai phương pháp mục đích tăng thời gian lao động thặng dư."
      },
      {
        "id": "c3_q39",
        "chapter": 3,
        "num": 39,
        "question": "Giá trị thặng dư tương đối và tuyệt đối đều được tạo ra nhờ tăng năng suất lao động xã hội.",
        "answer": false,
        "explanation": "Vì chỉ có giá trị thặng dư tương đối được tạo ra nhờ tăng năng suất lao động xã hội."
      },
      {
        "id": "c3_q40",
        "chapter": 3,
        "num": 40,
        "question": "Giá trị thặng dư siêu ngạch là hình thức biến tướng của giá trị thặng dư tương đối.",
        "answer": true,
        "explanation": "Vì đều được tạo ra dựa trên năng suất lao động."
      },
      {
        "id": "c3_q41",
        "chapter": 3,
        "num": 41,
        "question": "Bằng cách tăng cường độ lao động, nhà đầu tư có thể thu được giá trị thặng dư tuyệt đối.",
        "answer": true,
        "explanation": "Vì tăng cường độ lao động tương đương kéo dài thời gian lao động nên thu được giá trị thặng dư tuyệt đối."
      },
      {
        "id": "c3_q42",
        "chapter": 3,
        "num": 42,
        "question": "Tư bản chu chuyển càng nhanh thì lượng giá trị thặng dư thu được càng ít.",
        "answer": false,
        "explanation": "Vì tư bản chu chuyển càng nhanh tức là tốc độ chu chuyển tăng thì tổng khối lượng giá trị thặng dư thu được tăng."
      },
      {
        "id": "c3_q43",
        "chapter": 3,
        "num": 43,
        "question": "Khi thời gian chu chuyển của tư bản càng lớn thì tốc độ chu chuyển của tư bản càng chậm.",
        "answer": true,
        "explanation": "Vì thời gian chu chuyển tỷ lệ nghịch với tốc độ chu chuyển."
      },
      {
        "id": "c3_q44",
        "chapter": 3,
        "num": 44,
        "question": "Chi phí sản xuất TBCN thường lớn hơn tư bản ứng trước.",
        "answer": false,
        "explanation": "Vì chi phí sản xuất TBCN thường nhỏ hơn tư bản ứng trước."
      },
      {
        "id": "c3_q45",
        "chapter": 3,
        "num": 45,
        "question": "Chi phí sản xuất TBCN thường lớn hơn chi phí lao động xã hội (chi phí lao động thực tế xã hội).",
        "answer": false,
        "explanation": "Vì chi phí sản xuất TBCN luôn nhỏ hơn chi phí lao động xã hội."
      },
      {
        "id": "c3_q46",
        "chapter": 3,
        "num": 46,
        "question": "Chi phí sản xuất TBCN chỉ bao gồm các khoản chi phí liên quan đến việc thuê mướn sức lao động.",
        "answer": false,
        "explanation": "Vì chi phí sản xuất TBCN bao gồm chi phí mua tư liệu sản xuất và chi phí thuê mướn sức lao động."
      },
      {
        "id": "c3_q47",
        "chapter": 3,
        "num": 47,
        "question": "Cấu tạo hữu cơ tăng lên trong điều kiện tổng tư bản không đổi thì làm cho tỷ suất giá trị thặng dư không đổi.",
        "answer": false,
        "explanation": "Vì cấu tạo hữu cơ tăng lên thì cấu tạo kỹ thuật tăng lên (năng suất lao động tăng) dẫn đến tỷ suất giá trị thặng dư tăng lên."
      },
      {
        "id": "c3_q48",
        "chapter": 3,
        "num": 48,
        "question": "Tỷ suất lợi nhuận chỉ bị phụ thuộc vào tỷ suất giá trị thặng dư.",
        "answer": false,
        "explanation": "Vì tỷ suất lợi nhuận còn phụ thuộc vào cấu tạo hữu cơ, tốc độ chu chuyển, tỷ lệ tiết kiệm tư bản bất biến."
      },
      {
        "id": "c3_q49",
        "chapter": 3,
        "num": 49,
        "question": "Tỷ suất lợi nhuận sẽ giảm khi tỷ suất giá trị thặng dư tăng.",
        "answer": false,
        "explanation": "Vì tỷ suất lợi nhuận tỷ lệ thuận với tỷ suất giá trị thặng dư."
      },
      {
        "id": "c3_q50",
        "chapter": 3,
        "num": 50,
        "question": "Tỷ suất giá trị thặng dư tăng lên hay giảm xuống cũng không ảnh hưởng đến tỷ suất lợi nhuận.",
        "answer": false,
        "explanation": "Vì tỷ suất giá trị thặng dư tỷ lệ thuận với tỷ suất lợi nhuận."
      },
      {
        "id": "c3_q51",
        "chapter": 3,
        "num": 51,
        "question": "Cấu tạo hữu cơ tăng hay giảm cũng không ảnh hưởng đến tỷ suất lợi nhuận (tỷ suất giá trị thặng dư không đổi).",
        "answer": false,
        "explanation": "Vì cấu tạo hữu cơ tỷ lệ nghịch với tỷ suất lợi nhuận."
      },
      {
        "id": "c3_q52",
        "chapter": 3,
        "num": 52,
        "question": "Việc rút ngắn thời gian chu chuyển không ảnh hưởng gì đến tỷ suất lợi nhuận.",
        "answer": false,
        "explanation": "Vì tốc độ chu chuyển tỷ lệ thuận với tỷ suất lợi nhuận nên rút ngắn thời gian chu chuyển làm tăng tỷ suất lợi nhuận."
      },
      {
        "id": "c3_q53",
        "chapter": 3,
        "num": 53,
        "question": "Tích tụ tư bản là quá trình gia tăng quy mô tư bản cá biệt bằng cách sáp nhập tư bản.",
        "answer": false,
        "explanation": "Vì tích tụ tư bản là quá trình tăng quy mô tư bản cá biệt bằng cách tư bản hóa một bộ phận giá trị thặng dư.",
        "showTbTable": true
      },
      {
        "id": "c3_q54",
        "chapter": 3,
        "num": 54,
        "question": "Tập trung tư bản là dùng tư bản để mở rộng quy mô tư bản.",
        "answer": false,
        "explanation": "Vì tập trung tư bản là sự gia tăng quy mô tư bản cá biệt bằng cách hợp nhất, sáp nhập các tư bản sẵn có.",
        "showTbTable": true
      },
      {
        "id": "c3_q55",
        "chapter": 3,
        "num": 55,
        "question": "Tích tụ tư bản và tập trung tư bản đều làm cho quy mô tư bản cá biệt tăng lên, do đó quy mô tư bản xã hội cũng tăng.",
        "answer": false,
        "explanation": "Vì chỉ có tích tụ tư bản làm tăng quy mô tư bản xã hội.",
        "showTbTable": true
      },
      {
        "id": "c3_q56",
        "chapter": 3,
        "num": 56,
        "question": "Tích tụ tư bản là dùng tư bản để mở rộng quy mô tư bản.",
        "answer": false,
        "explanation": "Vì tích tụ tư bản là dùng giá trị thặng dư để mở rộng quy mô tư bản.",
        "showTbTable": true
      },
      {
        "id": "c3_q57",
        "chapter": 3,
        "num": 57,
        "question": "Tích tụ tư bản và tập trung tư bản đều dựa trên cơ sở giá trị thặng dư.",
        "answer": false,
        "explanation": "Vì chỉ có tích tụ tư bản dựa trên cơ sở giá trị thặng dư.",
        "showTbTable": true
      },
      {
        "id": "c3_q58",
        "chapter": 3,
        "num": 58,
        "question": "Trong giai đoạn CNTB tự do cạnh tranh, quy luật giá trị và quy luật giá trị thặng dư không còn tồn tại nữa.",
        "answer": false,
        "explanation": "Vì chúng vẫn tồn tại nhưng hình thức mới: quy luật giá cả sản xuất và quy luật lợi nhuận bình quân."
      },
      {
        "id": "c3_q59",
        "chapter": 3,
        "num": 59,
        "question": "Tỷ suất lợi nhuận bình quân là tỷ suất lợi nhuận mà nhà tư bản thu được trong mọi trường hợp.",
        "answer": false,
        "explanation": "Tỷ suất lợi nhuận bình quân chỉ hình thành do cạnh tranh giữa các ngành."
      },
      {
        "id": "c3_q60",
        "chapter": 3,
        "num": 60,
        "question": "Tỷ suất lợi nhuận bình quân được tính bằng tỷ lệ phần trăm giữa giá trị thặng dư và chi phí sản xuất của mỗi nhà tư bản.",
        "answer": false,
        "explanation": "Vì tỷ suất lợi nhuận bình quân được tính bằng tỷ lệ phần trăm giữa tổng giá trị thặng dư của xã hội chia cho tổng tư bản ứng trước của xã hội."
      },
      {
        "id": "c3_q61",
        "chapter": 3,
        "num": 61,
        "question": "Tư bản thương nghiệp là bộ phận tư bản được sử dụng để đầu tư vào sản xuất công nghiệp.",
        "answer": false,
        "explanation": "Vì tư bản thương nghiệp là bộ phận được sử dụng trong khâu lưu thông."
      },
      {
        "id": "c3_q62",
        "chapter": 3,
        "num": 62,
        "question": "Cũng như các loại tư bản khác, tư bản thương nghiệp có thể tạo ra giá trị thặng dư.",
        "answer": false,
        "explanation": "Vì tư bản thương nghiệp hoạt động trong khâu lưu thông mà lưu thông không tạo ra giá trị thặng dư."
      },
      {
        "id": "c3_q63",
        "chapter": 3,
        "num": 63,
        "question": "Lợi nhuận thương nghiệp là một phần giá trị thặng dư được tạo ra trong sản xuất công nghiệp.",
        "answer": true,
        "explanation": "Vì lợi nhuận thương nghiệp đảm nhận khâu bán hàng."
      },
      {
        "id": "c3_q64",
        "chapter": 3,
        "num": 64,
        "question": "Giá trị thặng dư là một phần của lợi nhuận thương nghiệp được tạo ra trong sản xuất công nghiệp.",
        "answer": false,
        "explanation": "Vì lợi nhuận thương nghiệp là một phần từ giá trị thặng dư."
      },
      {
        "id": "c3_q65",
        "chapter": 3,
        "num": 65,
        "question": "Lợi nhuận thương nghiệp là do tư bản thương nghiệp nhường lại cho tư bản công nghiệp, do đó lợi nhuận thương nghiệp phải lớn hơn giá trị thặng dư được tạo ra trong sản xuất.",
        "answer": false,
        "explanation": "Vì do tư bản công nghiệp nhường lại và nó luôn nhỏ hơn giá trị thặng dư."
      },
      {
        "id": "c3_q66",
        "chapter": 3,
        "num": 66,
        "question": "Lợi tức cho vay là một phần của lợi nhuận bình quân mà người chủ tư bản phải trả cho người đi vay.",
        "answer": false,
        "explanation": "Vì lợi tức cho vay là 1 phần của lợi nhuận bình quân mà người vay phải trả cho chủ sở hữu."
      },
      {
        "id": "c3_q67",
        "chapter": 3,
        "num": 67,
        "question": "Lợi tức là giá cả của tư bản cho vay.",
        "answer": true,
        "explanation": "Vì tư bản cho vay là hàng hoá đặc biệt mà lợi tức chính là cái giá mà đi vay phải trả."
      },
      {
        "id": "c3_q68",
        "chapter": 3,
        "num": 68,
        "question": "Lợi tức cổ phiếu và lợi tức trái phiếu đều bị phụ thuộc vào tình hình hoạt động của công ty cổ phần.",
        "answer": false,
        "explanation": "Vì chỉ có lợi tức cổ phiếu mới bị phụ thuộc vào tình hình hoạt động của công ty cổ phần."
      },
      {
        "id": "c3_q69",
        "chapter": 3,
        "num": 69,
        "question": "Lợi tức cổ phiếu và lợi tức trái phiếu đều là một khoảng thỏa thuận không đổi.",
        "answer": false,
        "explanation": "Vì lợi tức cổ phiếu thay đổi theo lợi nhuận công ty."
      },
      {
        "id": "c3_q70",
        "chapter": 3,
        "num": 70,
        "question": "Cổ phiếu và trái phiếu đều là các loại tư bản giả.",
        "answer": true,
        "explanation": "Vì chúng là những chứng khoán có giá."
      }
    ]
  },
  {
    "id": 4,
    "shortTitle": "Chương 4",
    "title": "Chương 4: Cạnh tranh và độc quyền trong nền kinh tế thị trường",
    "questions": [
      {
        "id": "c4_q1",
        "chapter": 4,
        "num": 1,
        "question": "Xuất khẩu tư bản là xuất khẩu hàng hóa ra nước ngoài để bán nhằm thu được lợi nhuận cao hơn.",
        "answer": false,
        "explanation": "Vì xuất khẩu tư bản là xuất khẩu giá trị ra nước ngoài để sản xuất nhằm bóc lột giá trị thặng dư."
      },
      {
        "id": "c4_q2",
        "chapter": 4,
        "num": 2,
        "question": "Xuất khẩu tư bản chỉ nhằm vào mục đích lợi nhuận.",
        "answer": false,
        "explanation": "Vì còn nhằm mục đích chính trị, địa chính trị, quân sự, mở rộng phạm vi ảnh hưởng giữa các cường quốc."
      },
      {
        "id": "c4_q3",
        "chapter": 4,
        "num": 3,
        "question": "Tư bản tài chính là loại tư bản xuất hiện cùng với sự hình thành của CNTB.",
        "answer": false,
        "explanation": "Vì tư bản tài chính chỉ xuất hiện ở giai đoạn độc quyền."
      },
      {
        "id": "c4_q4",
        "chapter": 4,
        "num": 4,
        "question": "Tư bản tài chính là sự kết hợp của tư bản công nghiệp và tư bản ngân hàng.",
        "answer": false,
        "explanation": "Vì là sự dung hợp giữa các tổ chức độc quyền công nghiệp và tổ chức độc quyền ngân hàng."
      },
      {
        "id": "c4_q5",
        "chapter": 4,
        "num": 5,
        "question": "Xanh - đi - ca là dạng tổ chức độc quyền mà chỉ kiểm soát giá bán hàng mà thôi.",
        "answer": false,
        "explanation": "Vì Xanh-đi-ca (Syndicate) kiểm soát toàn bộ khâu lưu thông (mua nguyên liệu và bán hàng hóa do ban quản trị chung đảm nhận), không chỉ kiểm soát giá bán hàng.",
        "showMonopolyTable": true
      },
      {
        "id": "c4_q6",
        "chapter": 4,
        "num": 6,
        "question": "Xanh - đi - ca và Tờ - rớt giống nhau ở chỗ các thành viên trong tổ chức được tự quyết sản xuất.",
        "answer": false,
        "explanation": "Vì chỉ có Xanh-đi-ca (Syndicate) các xí nghiệp thành viên vẫn được tự quyết về sản xuất; còn ở Tờ-rớt (Trust) các xí nghiệp mất độc lập cả về sản xuất lẫn lưu thông.",
        "showMonopolyTable": true
      },
      {
        "id": "c4_q7",
        "chapter": 4,
        "num": 7,
        "question": "Các - ten và Xanh - đi - ca giống nhau ở chỗ đều độc quyền lưu thông.",
        "answer": false,
        "explanation": "Vì chỉ có Xanh-đi-ca (Syndicate) độc quyền hoàn toàn khâu lưu thông; còn ở Các-ten (Cartel) các xí nghiệp chỉ thỏa thuận về giá cả, sản lượng, thị trường... nhưng vẫn giữ độc lập về cả sản xuất và lưu thông.",
        "showMonopolyTable": true
      },
      {
        "id": "c4_q8",
        "chapter": 4,
        "num": 8,
        "question": "Tất cả các tổ chức độc quyền giống nhau ở chỗ đều kiểm soát sản xuất.",
        "answer": false,
        "explanation": "Vì ở Các-ten (Cartel) và Xanh-đi-ca (Syndicate), các xí nghiệp thành viên vẫn giữ độc lập về sản xuất; chỉ có Tờ-rớt (Trust) và Công-xooc-xi-om (Consortium) mới kiểm soát cả sản xuất và lưu thông.",
        "showMonopolyTable": true
      },
      {
        "id": "c4_q9",
        "chapter": 4,
        "num": 9,
        "question": "Tất cả các tổ chức độc quyền giống nhau ở chỗ đều kiểm soát lưu thông.",
        "answer": false,
        "explanation": "Vì ở hình thức Các-ten (Cartel), các xí nghiệp tham gia chỉ ký hiệp nghị thỏa thuận về giá cả, sản lượng, thị trường... nhưng vẫn giữ độc lập về sản xuất và lưu thông, không bị kiểm soát hoàn toàn khâu lưu thông như Xanh-đi-ca, Tờ-rớt hay Công-xooc-xi-om.",
        "showMonopolyTable": true
      },
      {
        "id": "c4_q10",
        "chapter": 4,
        "num": 10,
        "question": "Tất cả các tổ chức độc quyền giống nhau ở chỗ đều kiểm soát một hay một số lĩnh vực nào đó.",
        "answer": true,
        "explanation": "Vì bản chất của độc quyền là sự liên minh giữa các doanh nghiệp lớn nhằm kiểm soát một hay một số lĩnh vực nào đó.",
        "showMonopolyTable": true
      },
      {
        "id": "c4_q11",
        "chapter": 4,
        "num": 11,
        "question": "Khi độc quyền xuất hiện thì trong nền kinh tế sẽ không còn cạnh tranh nữa.",
        "answer": false,
        "explanation": "Vì độc quyền chỉ làm cạnh tranh trở nên gay gắt phức tạp hơn."
      },
      {
        "id": "c4_q12",
        "chapter": 4,
        "num": 12,
        "question": "Trong độc quyền, không chỉ tồn tại sự cạnh tranh giữa các tổ chức độc quyền với nhau.",
        "answer": true,
        "explanation": "Vì còn có cạnh tranh nội bộ, cạnh tranh với các doanh nghiệp ngoài độc quyền."
      },
      {
        "id": "c4_q13",
        "chapter": 4,
        "num": 13,
        "question": "Trong độc quyền, không chỉ tồn tại sự cạnh tranh giữa độc quyền với ngoài độc quyền.",
        "answer": true,
        "explanation": "Vì còn cạnh tranh nội bộ và giữa các tổ chức độc quyền với nhau."
      },
      {
        "id": "c4_q14",
        "chapter": 4,
        "num": 14,
        "question": "Khi độc quyền xuất hiện, quy luật giá trị và quy luật giá trị thặng dư không còn tồn tại nữa.",
        "answer": false,
        "explanation": "Vì các quy luật này vẫn tồn tại nhưng thay đổi hình thức biểu hiện thành quy luật giá cả độc quyền và lợi nhuận độc quyền."
      },
      {
        "id": "c4_q15",
        "chapter": 4,
        "num": 15,
        "question": "Khi độc quyền xuất hiện, lợi nhuận mà nhà tư bản độc quyền thu được bằng với lợi nhuận bình quân.",
        "answer": false,
        "explanation": "Vì nhà tư bản độc quyền thu được lợi nhuận độc quyền cao hơn lợi nhuận bình quân."
      },
      {
        "id": "c4_q16",
        "chapter": 4,
        "num": 16,
        "question": "Khi độc quyền xuất hiện, lợi nhuận mà nhà tư bản độc quyền thu được bằng với lợi nhuận siêu ngạch độc quyền.",
        "answer": false,
        "explanation": "Vì lợi nhuận độc quyền bao gồm lợi nhuận bình quân và lợi nhuận siêu ngạch độc quyền."
      },
      {
        "id": "c4_q17",
        "chapter": 4,
        "num": 17,
        "question": "Cho dù có độc quyền hay không thì giá cả độc quyền cũng bằng chi phí sản xuất và lợi nhuận bình quân.",
        "answer": false,
        "explanation": "Vì chi phí sản xuất cộng lợi nhuận độc quyền mới bằng giá cả độc quyền."
      },
      {
        "id": "c4_q18",
        "chapter": 4,
        "num": 18,
        "question": "Giá cả độc quyền luôn lớn hơn giá cả sản xuất.",
        "answer": false,
        "explanation": "Vì giá cả độc quyền mua sẽ nhỏ hơn giá cả sản xuất."
      },
      {
        "id": "c4_q19",
        "chapter": 4,
        "num": 19,
        "question": "Độc quyền nhà nước là một chính sách trong giai đoạn CNTBĐQ.",
        "answer": false,
        "explanation": "Vì là một hình thái mới của chủ nghĩa tư bản độc quyền."
      },
      {
        "id": "c4_q20",
        "chapter": 4,
        "num": 20,
        "question": "Độc quyền nhà nước là một mối quan hệ trong giai đoạn CNTBĐQ.",
        "answer": true,
        "explanation": "Vì bản chất là sự kết hợp hệ thống các mối quan hệ kinh tế chính trị giữa tổ chức độc quyền tư nhân và bộ máy nhà nước nhằm điều tiết kinh tế."
      }
    ]
  },
  {
    "id": 5,
    "shortTitle": "Chương 5",
    "title": "Chương 5: Kinh tế thị trường định hướng XHCN và các quan hệ lợi ích kinh tế ở Việt Nam",
    "questions": [
      {
        "id": "c5_q1",
        "chapter": 5,
        "num": 1,
        "question": "Nền kinh tế thị trường ở Việt Nam là một nền kinh tế nhiều thành phần, các thành phần kinh tế bình đẳng và có vai trò như nhau trong nền kinh tế.",
        "answer": false,
        "explanation": "Vì có vai trò không như nhau, kinh tế nhà nước giữ vai trò chủ đạo."
      },
      {
        "id": "c5_q2",
        "chapter": 5,
        "num": 2,
        "question": "Trong nền kinh tế thị trường ở Việt Nam, kinh tế nhà nước và kinh tế tư nhân đều giữ vai trò chủ đạo.",
        "answer": false,
        "explanation": "Vì chỉ có kinh tế nhà nước giữ vai trò chủ đạo."
      },
      {
        "id": "c5_q3",
        "chapter": 5,
        "num": 3,
        "question": "Nền kinh tế ở Việt Nam là nền kinh tế nhiều thành phần nhưng chỉ có một hình thức sở hữu duy nhất là sở hữu nhà nước.",
        "answer": false,
        "explanation": "Vì có nhiều hình thức sở hữu."
      },
      {
        "id": "c5_q4",
        "chapter": 5,
        "num": 4,
        "question": "Nền kinh tế ở Việt Nam là nền kinh tế nhiều thành phần nên tất cả các thành phần kinh tế đều có vai trò quan trọng trong việc xây dựng một nền kinh tế độc lập, tự chủ.",
        "answer": true,
        "explanation": "Vì mỗi thành phần kinh tế đều là một bộ phận cấu thành hữu cơ cùng hợp lực phát triển kinh tế độc lập tự chủ."
      },
      {
        "id": "c5_q5",
        "chapter": 5,
        "num": 5,
        "question": "Trong nền kinh tế thị trường ở Việt Nam chỉ có một hình thức phân phối là phân phối theo lao động và hiệu quả kinh tế.",
        "answer": false,
        "explanation": "Vì còn hình thức khác là phân phối theo phúc lợi xã hội."
      },
      {
        "id": "c5_q6",
        "chapter": 5,
        "num": 6,
        "question": "Trong nền kinh tế thị trường ở Việt Nam ngoài hình thức phân phối theo lao động và hiệu quả kinh tế thì còn có hình thức phân phối theo phúc lợi xã hội.",
        "answer": true,
        "explanation": "Vì đây là sự kết hợp các hình thức phân phối nhằm vừa kích thích kinh tế, vừa đảm bảo công bằng xã hội."
      },
      {
        "id": "c5_q7",
        "chapter": 5,
        "num": 7,
        "question": "Phân phối theo phúc lợi xã hội là hình thức phân phối đặc trưng cho bản chất của mô hình kinh tế thị trường ở nước ta.",
        "answer": false,
        "explanation": "Vì phân phối theo phúc lợi xã hội là đặc trưng cho định hướng xã hội chủ nghĩa."
      },
      {
        "id": "c5_q8",
        "chapter": 5,
        "num": 8,
        "question": "Phân phối theo phúc lợi xã hội là hình thức phân phối đặc trưng cho bản chất của định hướng XHCN ở nước ta.",
        "answer": true,
        "explanation": "Vì hình thức thể hiện bản chất nhân văn, ưu việt của chế độ mới nhằm hướng tới mục tiêu phát triển cho con người."
      },
      {
        "id": "c5_q9",
        "chapter": 5,
        "num": 9,
        "question": "Lợi ích kinh tế là những lợi ích liên quan đến vật chất và tinh thần của con người.",
        "answer": false,
        "explanation": "Vì lợi ích kinh tế là lợi ích vật chất."
      },
      {
        "id": "c5_q10",
        "chapter": 5,
        "num": 10,
        "question": "Lợi ích kinh tế chỉ là động lực cho các hoạt động kinh tế mà thôi.",
        "answer": false,
        "explanation": "Vì lợi ích kinh tế còn là mục tiêu, cơ sở để thực hiện các lợi ích chính trị văn hóa, hoạt động kinh tế."
      }
    ]
  },
  {
    "id": 6,
    "shortTitle": "Chương 6",
    "title": "Chương 6: Công nghiệp hóa, hiện đại hóa và hội nhập kinh tế quốc tế của Việt Nam",
    "questions": [
      {
        "id": "c6_q1",
        "chapter": 6,
        "num": 1,
        "question": "Đặc trưng của cuộc cách mạng công nghiệp lần thứ nhất là chuyển từ lao động máy móc sang điện.",
        "answer": false,
        "explanation": "Vì chuyển từ lao động thủ công sang máy móc với động cơ hơi nước."
      },
      {
        "id": "c6_q2",
        "chapter": 6,
        "num": 2,
        "question": "Đặc điểm của quá trình công nghiệp hóa là thay thế lao động thủ công của con người bằng lao động của máy móc thiết bị.",
        "answer": true,
        "explanation": "Vì đây là bản chất cốt lõi của công nghiệp hóa nhằm tạo ra năng suất lao động xã hội cao."
      },
      {
        "id": "c6_q3",
        "chapter": 6,
        "num": 3,
        "question": "Quá trình công nghiệp hóa sẽ giúp cho nền kinh tế ngày càng trở nên hiện đại.",
        "answer": true,
        "explanation": "Vì công nghiệp hóa giúp đổi mới công nghệ, chuyển dịch cơ cấu kinh tế theo hướng tiên tiến, hiện đại."
      },
      {
        "id": "c6_q4",
        "chapter": 6,
        "num": 4,
        "question": "Quá trình công nghiệp hóa là quá trình biến một quốc gia lạc hậu thành một quốc gia phát triển.",
        "answer": false,
        "explanation": "Vì công nghiệp hóa chỉ biến một nước nông nghiệp lạc hậu thành nước công nghiệp; muốn thành quốc gia phát triển còn cần gắn liền với hiện đại hóa và các yếu tố khác."
      },
      {
        "id": "c6_q5",
        "chapter": 6,
        "num": 5,
        "question": "Tất cả các mô hình công nghiệp hóa trên thế giới đều bắt đầu với ngành công nghiệp nhẹ.",
        "answer": false,
        "explanation": "Vì mô hình công nghiệp hóa kiểu Liên Xô (cũ) ưu tiên phát triển công nghiệp nặng trước."
      },
      {
        "id": "c6_q6",
        "chapter": 6,
        "num": 6,
        "question": "Công nghiệp hóa và hiện đại hóa nền kinh tế là mục tiêu quan trọng hàng đầu giúp cho nền kinh tế Việt Nam có thể thoát khỏi nghèo nàn và lạc hậu.",
        "answer": true,
        "explanation": "Vì đây là nhiệm vụ trung tâm trong suốt thời kỳ quá độ lên CNXH ở Việt Nam để xây dựng cơ sở vật chất - kỹ thuật, phát triển lực lượng sản xuất."
      },
      {
        "id": "c6_q7",
        "chapter": 6,
        "num": 7,
        "question": "Ngoại thương là sự trao đổi hàng hóa hữu hình giữa các quốc gia.",
        "answer": false,
        "explanation": "Vì ngoại thương bao gồm cả trao đổi hàng hóa hữu hình và hàng hóa vô hình (dịch vụ) giữa các quốc gia."
      },
      {
        "id": "c6_q8",
        "chapter": 6,
        "num": 8,
        "question": "Đầu tư quốc tế là hình thức đầu tư vốn và hàng hóa ra nước ngoài.",
        "answer": false,
        "explanation": "Vì đầu tư quốc tế là hình thức di chuyển vốn (tài sản, tiền tệ, công nghệ...) từ nước này sang nước khác để kinh doanh kiếm lời (không bao gồm xuất nhập khẩu hàng hóa thông thường)."
      },
      {
        "id": "c6_q9",
        "chapter": 6,
        "num": 9,
        "question": "Chỉ có các doanh nghiệp tham gia vào hoạt động đầu tư quốc tế.",
        "answer": false,
        "explanation": "Vì chủ thể tham gia đầu tư quốc tế còn có chính phủ, các tổ chức tài chính - tiền tệ quốc tế và các cá nhân."
      },
      {
        "id": "c6_q10",
        "chapter": 6,
        "num": 10,
        "question": "Một nền kinh tế độc lập, tự chủ là một nền kinh tế không bị phụ thuộc vào thị trường nước ngoài.",
        "answer": false,
        "explanation": "Vì độc lập, tự chủ không có nghĩa là biệt lập, đóng cửa mà là không bị lệ thuộc, bị động trước các biến động bên ngoài trên cơ sở chủ động hội nhập kinh tế quốc tế."
      }
    ]
  }
];

const MOCK_EXAMS = [
  {
    "id": "exam_k1_2627_01",
    "title": "Đề kỳ 1 2026-2027 - Đề 01",
    "semester": "Kỳ 1 2026-2027 · Mới nhất",
    "code": "Đề 01",
    "durationMinutes": 15,
    "questions": [
      {
        "id": "e7_q1",
        "num": 1,
        "question": "Tích tụ và tập trung tư bản là quá trình tăng quy mô tư bản cá biệt và quy mô tư bản xã hội.",
        "answer": false,
        "explanation": "Cả tích tụ và tập trung tư bản đều làm tăng quy mô tư bản cá biệt, nhưng chỉ có tích tụ tư bản mới làm tăng quy mô tư bản xã hội (do tư bản hóa giá trị thặng dư); còn tập trung tư bản chỉ là sự sáp nhập các tư bản cá biệt có sẵn nên quy mô tư bản xã hội không đổi.",
        "showTbTable": true
      },
      {
        "id": "e7_q2",
        "num": 2,
        "question": "Quan hệ cung cầu của một loại hàng hóa có ảnh hưởng đến cả giá trị và giá cả của hàng hóa.",
        "answer": false,
        "explanation": "Giá trị của hàng hóa do hao phí lao động xã hội cần thiết quyết định trong sản xuất. Quan hệ cung – cầu trên thị trường chỉ ảnh hưởng làm giá cả biến động xoay quanh giá trị, không làm thay đổi giá trị của hàng hóa."
      },
      {
        "id": "e7_q3",
        "num": 3,
        "question": "Nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam là một nền kinh tế nhiều thành phần, do đó tất cả các thành phần kinh tế đều được xác định đóng vai trò quan trọng trong việc xây dựng một nền kinh tế độc lập, tự chủ.",
        "answer": true,
        "explanation": "Mỗi thành phần kinh tế đều là một bộ phận cấu thành hữu cơ, bình đẳng trước pháp luật, cùng hợp lực phát triển để xây dựng nền kinh tế độc lập, tự chủ (trong đó kinh tế nhà nước giữ vai trò chủ đạo)."
      },
      {
        "id": "e7_q4",
        "num": 4,
        "question": "Tất cả tiền trong nền kinh tế thị trường đều vận động theo công thức là H – T – H'.",
        "answer": false,
        "explanation": "Trong nền kinh tế thị trường, chỉ có tiền trong lưu thông hàng hóa giản đơn mới vận động theo công thức H – T – H' (mục đích giá trị sử dụng); còn tiền với tư cách là tư bản vận động theo công thức T – H – T' (mục đích giá trị thặng dư)."
      },
      {
        "id": "e7_q5",
        "num": 5,
        "question": "Khi độc quyền xuất hiện, trong nền kinh tế sẽ chỉ tồn tại hình thức cạnh tranh giữa các tổ chức độc quyền với nhau.",
        "answer": false,
        "explanation": "Khi độc quyền xuất hiện còn tồn tại cạnh tranh giữa các tổ chức độc quyền với các doanh nghiệp ngoài độc quyền, cạnh tranh giữa các tổ chức độc quyền với nhau và cạnh tranh trong nội bộ các tổ chức độc quyền."
      },
      {
        "id": "e7_q6",
        "num": 6,
        "question": "Lao động cụ thể là một trong những nguồn gốc tạo ra giá trị sử dụng của hàng hóa.",
        "answer": true,
        "explanation": "Giá trị sử dụng của hàng hóa do hai nguồn gốc cấu thành là lao động cụ thể và vật chất của tự nhiên. Do đó lao động cụ thể là một trong những nguồn gốc tạo ra giá trị sử dụng của hàng hóa."
      },
      {
        "id": "e7_q7",
        "num": 7,
        "question": "Mục đích của lưu thông hàng hóa không phải là tạo ra giá trị thặng dư.",
        "answer": true,
        "explanation": "Mục đích của lưu thông hàng hóa giản đơn (H – T – H') là giá trị sử dụng nhằm thỏa mãn nhu cầu tiêu dùng; còn mục đích tạo ra giá trị thặng dư là của lưu thông tư bản (T – H – T')."
      }
    ],
    "calcEssay": {
      "title": "Câu 2 (3 điểm) – Phần Tự luận tính toán (Đề kỳ 1 2026-2027 · Đề 01)",
      "promptHtml": "\n      <p>Trong năm 2026, một doanh nghiệp có chi phí sản xuất là <strong>300 tỷ đồng</strong>; khấu hao tư bản cố định chiếm <strong>20% chi phí sản xuất</strong>; giá trị tiền lương bằng <strong>1/6 giá trị tư bản lưu động</strong>; thời gian lao động thặng dư gấp <strong>1,5 lần</strong> thời gian lao động tất yếu; tư bản cố định có thời gian sử dụng là <strong>10 năm</strong>. Doanh nghiệp dành <strong>30% giá trị thặng dư</strong> cho quỹ tiêu dùng, phần còn lại dùng để tích lũy tư bản đầu tư cho năm 2027 (giả sử giá cả bằng giá trị, cấu tạo hữu cơ của tư bản không đổi).</p>\n      <p><strong>Yêu cầu:</strong></p>\n      <ol type=\"a\">\n        <li>Xác định tư bản bất biến, tư bản khả biến và tổng giá trị tư bản ứng trước năm 2026.</li>\n        <li>Xác định tổng giá trị sản phẩm trong năm 2026 và cấu tạo hữu cơ của tư bản.</li>\n        <li>Xác định tư bản bất biến và tư bản khả biến đầu tư năm 2027.</li>\n      </ol>\n    ",
      "solutionHtml": "\n      <p><strong>Tóm tắt (năm 2026):</strong> k = 300 tỷ; khc1 = 20% k; v = (1/6)(c2 + v); t' = 1,5t; phần m tiêu dùng = 30% m (phần m tích lũy = 70% m); c1 dùng 10 năm</p>\n      <p><strong>a/</strong></p>\n      <ul>\n        <li>khc1 = 20% · k = 20% · 300 = <strong>60 (tỷ đồng)</strong> ⇒ c1 = khc1 · 10 = 60 · 10 = <strong>600 (tỷ đồng)</strong></li>\n        <li>v = (1/6)(c2 + v) ⇒ 6v = c2 + v ⇒ c2 = 5v</li>\n        <li>k = khc1 + c2 + v = 300 ⇒ 60 + 5v + v = 300 ⇒ 6v = 240 ⇒ <strong>v = 40 (tỷ đồng)</strong>; c2 = 5 · 40 = <strong>200 (tỷ đồng)</strong></li>\n        <li><strong>Tư bản bất biến:</strong> c = c1 + c2 = 600 + 200 = <strong>800 (tỷ đồng)</strong></li>\n        <li><strong>Tổng giá trị tư bản ứng trước năm 2026:</strong> c + v = 800 + 40 = <strong>840 (tỷ đồng)</strong></li>\n      </ul>\n      <p><strong>b/</strong></p>\n      <ul>\n        <li>t' = 1,5t ⇒ m' = (t'/t) · 100% = 150% ⇒ m = v · m' = 40 · 150% = <strong>60 (tỷ đồng)</strong></li>\n        <li><strong>Tổng giá trị sản phẩm năm 2026:</strong> G = khc1 + c2 + v + m = 60 + 200 + 40 + 60 = <strong>360 (tỷ đồng)</strong></li>\n        <li><strong>Cấu tạo hữu cơ của tư bản:</strong> c/v = 800 / 40 = <strong>20/1</strong> (hay 20)</li>\n      </ul>\n      <p><strong>c/</strong></p>\n      <ul>\n        <li>Phần m dùng để tích lũy cho năm 2027 = 70% · m = 70% · 60 = <strong>42 (tỷ đồng)</strong></li>\n        <li>Ta có: Δc + Δv = 42 và Δc / Δv = 20/1 ⇒ 21 · Δv = 42 ⇒ Δv = <strong>2 (tỷ đồng)</strong>; Δc = 20 · 2 = <strong>40 (tỷ đồng)</strong></li>\n        <li><strong>c_sau (năm 2027)</strong> = c + Δc = 800 + 40 = <strong>840 (tỷ đồng)</strong></li>\n        <li><strong>v_sau (năm 2027)</strong> = v_đầu + Δv = 40 + 2 = <strong>42 (tỷ đồng)</strong></li>\n      </ul>\n    "
    }
  },
  {
    "id": "exam_k1_2627_03",
    "title": "Đề kỳ 1 2026-2027 - Đề 03",
    "semester": "Kỳ 1 2026-2027 · Mới nhất",
    "code": "Đề 03",
    "durationMinutes": 15,
    "questions": [
      {
        "id": "e8_q1",
        "num": 1,
        "question": "Trong sản xuất tư bản chủ nghĩa, lao động sống của công nhân tạo ra cả giá trị cũ và giá trị mới của hàng hóa.",
        "answer": false,
        "explanation": "Bằng lao động sống (lao động trừu tượng), người công nhân chỉ tạo ra giá trị mới (v + m); còn giá trị cũ (c) là lao động quá khứ kết tinh trong tư liệu sản xuất, chỉ được lao động cụ thể bảo toàn và chuyển dịch vào sản phẩm mới."
      },
      {
        "id": "e8_q2",
        "num": 2,
        "question": "Giá trị trao đổi không phải là thuộc tính của hàng hóa.",
        "answer": true,
        "explanation": "Hàng hóa có hai thuộc tính là giá trị sử dụng và giá trị. Giá trị trao đổi chỉ là hình thức biểu hiện bên ngoài của giá trị hàng hóa, không phải là thuộc tính của hàng hóa."
      },
      {
        "id": "e8_q3",
        "num": 3,
        "question": "Thành phần kinh tế nhà nước và kinh tế tập thể của Việt Nam hiện nay được xác định là thành phần kinh tế đóng vai trò chủ đạo.",
        "answer": false,
        "explanation": "Trong nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam hiện nay, chỉ có kinh tế nhà nước giữ vai trò chủ đạo (kinh tế nhà nước cùng với kinh tế tập thể ngày càng trở thành nền tảng vững chắc của nền kinh tế quốc dân)."
      },
      {
        "id": "e8_q4",
        "num": 4,
        "question": "Thời gian lao động thặng dư là thời gian người công nhân tạo ra một lượng giá trị mới ngang bằng với giá trị thặng dư.",
        "answer": true,
        "explanation": "Ngày lao động gồm thời gian lao động tất yếu (tạo ra giá trị mới ngang bằng giá trị sức lao động v) và thời gian lao động thặng dư (tạo ra lượng giá trị mới ngang bằng với giá trị thặng dư m)."
      },
      {
        "id": "e8_q5",
        "num": 5,
        "question": "Bất kỳ sản phẩm nào do lao động tạo ra, có giá trị sử dụng thì đều là hàng hóa.",
        "answer": false,
        "explanation": "Sản phẩm do lao động tạo ra và có giá trị sử dụng chỉ trở thành hàng hóa khi nó được sản xuất ra để trao đổi, mua bán trên thị trường (nếu chỉ để tự cung tự cấp thì không phải là hàng hóa)."
      },
      {
        "id": "e8_q6",
        "num": 6,
        "question": "Tổ chức độc quyền là tổ chức liên minh giữa các nhà tư bản nhằm mục đích thu được lợi nhuận.",
        "answer": false,
        "explanation": "Tổ chức độc quyền là sự liên minh giữa các doanh nghiệp/nhà tư bản lớn, có khả năng thâu tóm việc sản xuất và tiêu thụ một số loại hàng hóa nhằm định ra giá cả độc quyền để thu lợi nhuận độc quyền cao (không phải liên minh các nhà tư bản thông thường chỉ nhằm thu lợi nhuận)."
      },
      {
        "id": "e8_q7",
        "num": 7,
        "question": "Khi thời gian chu chuyển của tư bản tăng thì tổng giá trị thặng dư thu được trong một năm sẽ giảm.",
        "answer": true,
        "explanation": "Thời gian chu chuyển tỷ lệ nghịch với tốc độ chu chuyển (n = CH / ch). Khi thời gian chu chuyển tăng thì tốc độ chu chuyển giảm (số vòng quay trong năm ít đi), làm tổng khối lượng giá trị thặng dư thu được trong năm giảm."
      }
    ],
    "calcEssay": {
      "title": "Câu 2 (3 điểm) – Phần Tự luận tính toán (Đề kỳ 1 2026-2027 · Đề 03)",
      "promptHtml": "\n          <p>Trong năm 2025, chi phí sản xuất của một doanh nghiệp là <strong>500 tỷ đồng</strong>; khấu hao tư bản cố định chiếm <strong>20% chi phí sản xuất</strong>; giá trị tiền lương bằng <strong>1/8 giá trị tư bản lưu động</strong>; thời gian lao động thặng dư gấp <strong>1,2 lần</strong> thời gian lao động tất yếu; tư bản cố định có thời gian sử dụng là <strong>10 năm</strong>. Doanh nghiệp dành <strong>4 tỷ đồng</strong> giá trị thặng dư cho tiêu dùng, phần còn lại dùng để tích lũy tư bản đầu tư cho năm sau (giả sử giá cả bằng giá trị, cấu tạo hữu cơ của tư bản không đổi).</p>\n          <p><strong>Yêu cầu:</strong></p>\n          <ol>\n            <li>Xác định tổng giá trị tư bản đầu tư của doanh nghiệp và cấu tạo hữu cơ của tư bản.</li>\n            <li>Xác định tổng giá trị hàng hóa sản xuất ra trong năm 2025 và tỷ suất lợi nhuận của doanh nghiệp.</li>\n            <li>Xác định tư bản bất biến và tư bản khả biến đầu tư cho năm sau.</li>\n          </ol>\n        ",
      "solutionHtml": "\n          <p><strong>Tóm tắt (năm 2025):</strong> k = 500 tỷ; khc1 = 20% k; v = (1/8)(c2 + v); t'/t = 1,2; c1 dùng 10 năm; phần m tiêu dùng = 4 tỷ</p>\n          <p><strong>1/</strong></p>\n          <ul>\n            <li>khc1 = 20% · k = 20% · 500 = <strong>100 (tỷ đồng)</strong> ⇒ c1 = khc1 · 10 = 100 · 10 = <strong>1.000 (tỷ đồng)</strong></li>\n            <li>v = (1/8)(c2 + v) ⇒ 8v = c2 + v ⇒ c2 = 7v</li>\n            <li>k = khc1 + c2 + v = 500 ⇒ 100 + 7v + v = 500 ⇒ 8v = 400 ⇒ <strong>v = 50 (tỷ đồng)</strong>; c2 = 7 · 50 = <strong>350 (tỷ đồng)</strong></li>\n            <li>c = c1 + c2 = 1.000 + 350 = <strong>1.350 (tỷ đồng)</strong></li>\n            <li><strong>Tổng giá trị tư bản đầu tư:</strong> c + v = 1.350 + 50 = <strong>1.400 (tỷ đồng)</strong></li>\n            <li><strong>Cấu tạo hữu cơ:</strong> c/v = 1.350 / 50 = <strong>27/1</strong> (hay 27)</li>\n          </ul>\n          <p><strong>2/</strong></p>\n          <ul>\n            <li>t'/t = 1,2 ⇒ m' = (t'/t) · 100% = 120% ⇒ m = v · m' = 50 · 120% = <strong>60 (tỷ đồng)</strong></li>\n            <li><strong>Tổng giá trị hàng hóa năm 2025:</strong> G = khc1 + c2 + v + m = 100 + 350 + 50 + 60 = <strong>560 (tỷ đồng)</strong></li>\n            <li><strong>Tỷ suất lợi nhuận:</strong> p' = [m / (c + v)] · 100% = (60 / 1.400) · 100% ≈ <strong>4,29%</strong></li>\n          </ul>\n          <p><strong>3/</strong></p>\n          <ul>\n            <li>Phần m dùng để tích lũy = 60 − 4 = <strong>56 (tỷ đồng)</strong></li>\n            <li>Ta có: Δc + Δv = 56 và Δc / Δv = 27/1 ⇒ 28 · Δv = 56 ⇒ Δv = <strong>2 (tỷ đồng)</strong>; Δc = 27 · 2 = <strong>54 (tỷ đồng)</strong></li>\n            <li><strong>c_sau</strong> = c + Δc = 1.350 + 54 = <strong>1.404 (tỷ đồng)</strong></li>\n            <li><strong>v_sau</strong> = v_đầu + Δv = 50 + 2 = <strong>52 (tỷ đồng)</strong></li>\n          </ul>\n        "
    }
  },
  {
    "id": "exam_he_2526_01",
    "title": "Đề kỳ hè 2025-2026 - Đề 01",
    "semester": "Kỳ hè 2025-2026",
    "code": "Đề 01",
    "durationMinutes": 15,
    "questions": [
      {
        "id": "e1_q1",
        "num": 1,
        "question": "Giá cả là một hình thức biểu hiện của giá trị hàng hóa.",
        "answer": true,
        "explanation": "Giá trị là nội dung, cơ sở của giá cả; còn giá cả là hình thức biểu hiện bằng tiền của giá trị hàng hóa trên thị trường."
      },
      {
        "id": "e1_q2",
        "num": 2,
        "question": "Trong điều kiện các nhân tố khác không đổi, nếu cấu tạo hữu cơ của tư bản tăng thì tỷ suất lợi nhuận sẽ tăng tương ứng.",
        "answer": false,
        "explanation": "Trong điều kiện tỷ suất giá trị thặng dư (m') và các nhân tố khác không đổi, cấu tạo hữu cơ của tư bản (c/v) tỷ lệ nghịch với tỷ suất lợi nhuận (p' = m' / (c/v + 1)). Do đó, khi cấu tạo hữu cơ tăng thì tỷ suất lợi nhuận sẽ giảm, chứ không tăng."
      },
      {
        "id": "e1_q3",
        "num": 3,
        "question": "Tư bản cố định có đặc điểm chuyển dịch hết giá trị vào sản phẩm mới nhiều lần.",
        "answer": false,
        "explanation": "Tư bản cố định tham gia toàn bộ vào quá trình sản xuất nhưng chỉ chuyển dịch từng phần giá trị (theo mức độ hao mòn) vào sản phẩm mới qua nhiều chu kỳ sản xuất, chứ không phải chuyển dịch hết nhiều lần."
      },
      {
        "id": "e1_q4",
        "num": 4,
        "question": "Lao động cụ thể tạo ra giá trị của hàng hóa và chỉ tồn tại trong nền sản xuất hàng hóa.",
        "answer": false,
        "explanation": "Lao động cụ thể tạo ra giá trị sử dụng của hàng hóa và là phạm trù vĩnh viễn tồn tại trong mọi nền sản xuất. Lao động trừu tượng mới là lao động tạo ra giá trị của hàng hóa và chỉ tồn tại trong nền sản xuất hàng hóa."
      },
      {
        "id": "e1_q5",
        "num": 5,
        "question": "Giá cả độc quyền được tính bằng chi phí sản xuất cộng với lợi nhuận bình quân.",
        "answer": false,
        "explanation": "Giá cả độc quyền được tính bằng chi phí sản xuất cộng với lợi nhuận độc quyền. Chi phí sản xuất cộng với lợi nhuận bình quân là giá cả sản xuất."
      },
      {
        "id": "e1_q6",
        "num": 6,
        "question": "Nguồn gốc của lợi nhuận thương nghiệp là một phần lợi nhuận siêu ngạch mà nhà tư bản sản xuất trả cho nhà tư bản thương nghiệp.",
        "answer": false,
        "explanation": "Nguồn gốc của lợi nhuận thương nghiệp là một phần giá trị thặng dư được tạo ra trong sản xuất công nghiệp mà nhà tư bản công nghiệp nhường lại cho nhà tư bản thương nghiệp vì đã đảm nhận khâu lưu thông, bán hàng."
      },
      {
        "id": "e1_q7",
        "num": 7,
        "question": "Mục tiêu của công nghiệp hóa không phải là chuyển từ nền kinh tế nông nghiệp sang nền kinh tế tri thức.",
        "answer": true,
        "explanation": "Mục tiêu của công nghiệp hóa là chuyển đổi nền sản xuất xã hội từ dựa trên lao động thủ công sang dựa trên lao động bằng máy móc (chuyển từ nền kinh tế nông nghiệp sang nền kinh tế công nghiệp); để tiến tới nền kinh tế tri thức cần gắn liền với hiện đại hóa."
      }
    ],
    "calcEssay": {
      "title": "Câu 2 (3 điểm) – Phần Tự luận tính toán (Đề kỳ hè 2025-2026 · Đề 01)",
      "promptHtml": "\n          <p>Tổng số tư bản lưu động của một doanh nghiệp sử dụng trong năm 2020 là <strong>1750 tỷ đồng</strong>, trong đó giá trị của nguyên, nhiên, vật liệu gấp <strong>6 lần</strong> giá trị của tiền lương; thời gian lao động thặng dư gấp <strong>1,6 lần</strong> thời gian lao động tất yếu; cấu tạo hữu cơ của tư bản là <strong>33/1</strong>; tư bản cố định có thời gian sử dụng là <strong>15 năm</strong> (giả sử giá cả bằng giá trị).</p>\n          <p><strong>Yêu cầu:</strong></p>\n          <ol>\n            <li>Tính tổng giá trị tư bản mà doanh nghiệp đang sử dụng và chi phí sản xuất của doanh nghiệp trong năm 2020.</li>\n            <li>Tính giá trị của đơn vị hàng hóa nếu năng suất lao động của doanh nghiệp trong năm 2020 là 4.000.000 sản phẩm/năm.</li>\n            <li>Giả sử doanh nghiệp sử dụng 179 tỷ đồng cho tiêu dùng, số giá trị thặng dư còn lại được sử dụng cho tích lũy tư bản vào năm 2021. Hãy xác định số lượng tư bản bất biến và tư bản khả biến của doanh nghiệp vào năm 2021 khi cấu tạo hữu cơ của tư bản không đổi.</li>\n          </ol>\n        ",
      "solutionHtml": "\n          <p><strong>Tóm tắt:</strong> c2 + v = 1.750 tỷ; c2 = 6v; t' = 1,6t; c/v = 33/1; c1 dùng 15 năm</p>\n          <p><strong>1/</strong></p>\n          <ul>\n            <li>c2 + v = 1.750 và c2 = 6v ⇒ v = 1.750 / 7 = <strong>250 (tỷ)</strong>; c2 = <strong>1.500 (tỷ)</strong></li>\n            <li>c/v = 33/1 ⇒ c = 250 · 33 = <strong>8.250 (tỷ)</strong> ⇒ <strong>c + v = 8.500 (tỷ đồng)</strong></li>\n            <li>c1 = c − c2 = 8.250 − 1.500 = 6.750 tỷ ⇒ khc1 = 6.750 / 15 = <strong>450 (tỷ đồng)</strong></li>\n            <li>Chi phí sản xuất năm 2020: <strong>k</strong> = khc1 + c2 + v = 450 + 1.500 + 250 = <strong>2.200 (tỷ đồng)</strong></li>\n          </ul>\n          <p><strong>2/</strong></p>\n          <ul>\n            <li>t' = 1,6t ⇒ m' = (t'/t) · 100% = 160% ⇒ m = v · m' = 250 · 160% = <strong>400 (tỷ đồng)</strong></li>\n            <li>Tổng giá trị hàng hóa: G = khc1 + c2 + v + m = 450 + 1.500 + 250 + 400 = <strong>2.600 (tỷ đồng)</strong></li>\n            <li>Giá trị 1 đơn vị hàng hóa = 2.600 tỷ / 4.000.000 sp = <strong>650.000 đồng/sản phẩm</strong></li>\n          </ul>\n          <p><strong>3/</strong></p>\n          <ul>\n            <li>Phần m dùng để tích lũy = 400 − 179 = <strong>221 (tỷ đồng)</strong></li>\n            <li>Δc = (221 / 34) · 33 = <strong>214,5 (tỷ)</strong>; Δv = 221 / 34 = <strong>6,5 (tỷ)</strong></li>\n            <li><strong>c_sau (năm 2021)</strong> = c + Δc = 8.250 + 214,5 = <strong>8.464,5 (tỷ đồng)</strong></li>\n            <li><strong>v_sau (năm 2021)</strong> = v_đầu + Δv = 250 + 6,5 = <strong>256,5 (tỷ đồng)</strong></li>\n          </ul>\n        "
    }
  },
  {
    "id": "exam_he_2526_02",
    "title": "Đề kỳ hè 2025-2026 - Đề 02",
    "semester": "Kỳ hè 2025-2026",
    "code": "Đề 02",
    "durationMinutes": 15,
    "questions": [
      {
        "id": "e2_q1",
        "num": 1,
        "question": "Giá trị sử dụng của hàng hóa càng nhiều thì giá cả của hàng hóa càng cao.",
        "answer": false,
        "explanation": "Giá cả là biểu hiện bằng tiền của giá trị hàng hóa, mà giá trị hàng hóa do thời gian lao động xã hội cần thiết quyết định, không phụ thuộc trực tiếp vào mức độ hay số lượng giá trị sử dụng."
      },
      {
        "id": "e2_q2",
        "num": 2,
        "question": "Tập trung tư bản vừa làm tăng quy mô tư bản cá biệt vừa làm tăng quy mô tư bản xã hội.",
        "answer": false,
        "explanation": "Tập trung tư bản là sự hợp nhất các tư bản sẵn có nên chỉ làm tăng quy mô tư bản cá biệt, còn quy mô tư bản xã hội không đổi. Chỉ có tích tụ tư bản mới làm tăng cả quy mô tư bản cá biệt và tư bản xã hội.",
        "showTbTable": true
      },
      {
        "id": "e2_q3",
        "num": 3,
        "question": "Khi năng suất lao động tăng lên sẽ làm tăng tổng số giá trị hàng hóa được tạo ra và giá trị của một đơn vị hàng hóa sẽ giảm xuống.",
        "answer": false,
        "explanation": "Khi năng suất lao động tăng lên, giá trị của một đơn vị hàng hóa sẽ giảm xuống, nhưng tổng số giá trị hàng hóa được tạo ra trong cùng một khoảng thời gian là không đổi.",
        "showGTable": true
      },
      {
        "id": "e2_q4",
        "num": 4,
        "question": "Tư bản bất biến và tư bản khả biến có vai trò giống nhau trong quá trình sản xuất hàng hóa và tạo ra giá trị thặng dư.",
        "answer": false,
        "explanation": "Hai bộ phận này có vai trò khác nhau: tư bản bất biến là điều kiện gián tiếp (chuyển nguyên giá trị vào sản phẩm), còn tư bản khả biến là nguồn gốc trực tiếp tạo ra giá trị mới và giá trị thặng dư."
      },
      {
        "id": "e2_q5",
        "num": 5,
        "question": "Trong chủ nghĩa tư bản độc quyền, xuất khẩu tư bản được thực hiện dưới các hình thức xuất khẩu hàng hóa và đầu tư tư bản ra nước ngoài.",
        "answer": false,
        "explanation": "Xuất khẩu tư bản là xuất khẩu giá trị ra nước ngoài để thu giá trị thặng dư, không bao gồm xuất khẩu hàng hóa. Hai hình thức của xuất khẩu tư bản là đầu tư trực tiếp (FDI) và đầu tư gián tiếp."
      },
      {
        "id": "e2_q6",
        "num": 6,
        "question": "Tuần hoàn của tư bản là sự vận động liên tục của tư bản, nhưng nó không phản ánh tốc độ vận động của tư bản.",
        "answer": true,
        "explanation": "Tuần hoàn của tư bản chỉ thể hiện mặt chất của sự vận động (các giai đoạn và hình thái biến hóa của tư bản). Chu chuyển của tư bản mới thể hiện mặt lượng và tốc độ vận động của tư bản."
      },
      {
        "id": "e2_q7",
        "num": 7,
        "question": "Cuộc cách mạng công nghiệp lần thứ nhất đã chuyển từ nền sản xuất cơ khí sang nền sản xuất điện cơ khí.",
        "answer": false,
        "explanation": "Cách mạng công nghiệp lần thứ nhất chuyển từ lao động thủ công sang sản xuất cơ khí (máy hơi nước). Chuyển từ cơ khí sang điện - cơ khí là nội dung của cách mạng công nghiệp lần thứ hai."
      }
    ]
  },
  {
    "id": "exam_k1_2526_01",
    "title": "Đề kỳ 1 2025-2026 - Đề 01",
    "semester": "Kỳ 1 2025-2026",
    "code": "Đề 01",
    "durationMinutes": 15,
    "questions": [
      {
        "id": "e3_q1",
        "num": 1,
        "question": "Quy luật giá trị yêu cầu trao đổi và mua bán hàng hóa phải dựa trên cơ sở bù đắp hao phí lao động cá biệt cho nhau.",
        "answer": false,
        "explanation": "Theo yêu cầu của quy luật giá trị, trao đổi và mua bán hàng hóa phải dựa trên nguyên tắc ngang giá, tức là dựa trên cơ sở hao phí lao động xã hội cần thiết chứ không phải hao phí lao động cá biệt."
      },
      {
        "id": "e3_q2",
        "num": 2,
        "question": "Nội dung của cuộc cách mạng công nghiệp lần thứ hai là sử dụng công nghệ thông tin để tự động hóa sản xuất.",
        "answer": false,
        "explanation": "Sử dụng công nghệ thông tin để tự động hóa sản xuất là nội dung của cuộc cách mạng công nghiệp lần thứ ba. Cách mạng công nghiệp lần thứ hai sử dụng năng lượng điện và động cơ điện để sản xuất hàng loạt."
      },
      {
        "id": "e3_q3",
        "num": 3,
        "question": "Tốc độ chu chuyển của tư bản càng nhanh thì tổng giá trị thặng dư thu được càng giảm.",
        "answer": false,
        "explanation": "Tốc độ chu chuyển của tư bản càng nhanh (số vòng quay trong năm tăng) thì tổng khối lượng giá trị thặng dư thu được trong năm càng tăng."
      },
      {
        "id": "e3_q4",
        "num": 4,
        "question": "Khi năng suất lao động tăng, cường độ lao động giảm, các nhân tố khác không đổi thì giá trị của một đơn vị hàng hóa sẽ giảm xuống.",
        "answer": true,
        "explanation": "Năng suất lao động tăng làm giảm lượng giá trị của một đơn vị hàng hóa; trong khi cường độ lao động thay đổi không làm ảnh hưởng đến giá trị một đơn vị hàng hóa. Vì vậy giá trị đơn vị hàng hóa sẽ giảm xuống.",
        "showGTable": true
      },
      {
        "id": "e3_q5",
        "num": 5,
        "question": "Tỷ suất lợi nhuận có xu hướng giảm do cấu tạo hữu cơ của tư bản có xu hướng ngày càng tăng.",
        "answer": true,
        "explanation": "Trong điều kiện tỷ suất giá trị thặng dư không đổi, tỷ suất lợi nhuận tỷ lệ nghịch với cấu tạo hữu cơ của tư bản (c/v). Khi c/v có xu hướng ngày càng tăng thì tỷ suất lợi nhuận có xu hướng giảm dần."
      },
      {
        "id": "e3_q6",
        "num": 6,
        "question": "Lao động của người sản xuất hàng hóa có tính hai mặt, trong đó lao động trừu tượng sẽ thực hiện chuyển hóa giá trị cũ vào sản phẩm và đồng thời quyết định giá trị mới được tạo ra.",
        "answer": false,
        "explanation": "Lao động cụ thể mới là mặt thực hiện bảo tồn và chuyển hóa giá trị cũ (c) vào sản phẩm mới; còn lao động trừu tượng tạo ra giá trị mới (v + m)."
      },
      {
        "id": "e3_q7",
        "num": 7,
        "question": "Trong chủ nghĩa tư bản độc quyền, xuất khẩu tư bản là hoạt động đưa hàng hóa ra nước ngoài để bán nhằm thu lại lợi nhuận cao hơn.",
        "answer": false,
        "explanation": "Đưa hàng hóa ra nước ngoài để bán là xuất khẩu hàng hóa. Xuất khẩu tư bản là xuất khẩu giá trị (đầu tư vốn) ra nước ngoài nhằm bóc lột giá trị thặng dư và thu lợi nhuận ở nước sở tại."
      }
    ]
  },
  {
    "id": "exam_k1_2526_02",
    "title": "Đề kỳ 1 2025-2026 - Đề 02",
    "semester": "Kỳ 1 2025-2026",
    "code": "Đề 02",
    "durationMinutes": 15,
    "questions": [
      {
        "id": "e4_q1",
        "num": 1,
        "question": "Lao động trừu tượng là phạm trù vĩnh viễn, tồn tại trong mọi nền sản xuất xã hội.",
        "answer": false,
        "explanation": "Lao động trừu tượng là phạm trù lịch sử, chỉ tồn tại trong nền sản xuất hàng hóa để phục vụ việc quy đổi và trao đổi. Lao động cụ thể mới là phạm trù vĩnh viễn."
      },
      {
        "id": "e4_q2",
        "num": 2,
        "question": "Giá trị thặng dư tuyệt đối và giá trị thặng dư siêu ngạch đều được tạo ra nhờ tăng năng suất lao động.",
        "answer": false,
        "explanation": "Giá trị thặng dư tuyệt đối được tạo ra bằng cách kéo dài ngày lao động hoặc tăng cường độ lao động. Chỉ có giá trị thặng dư siêu ngạch (và tương đối) mới dựa trên việc tăng năng suất lao động."
      },
      {
        "id": "e4_q3",
        "num": 3,
        "question": "Tư bản khả biến là nguồn gốc trực tiếp tạo ra giá trị thặng dư, nên tư bản bất biến không có vai trò gì trong quá trình này.",
        "answer": false,
        "explanation": "Tư bản bất biến tuy không trực tiếp tạo ra giá trị thặng dư nhưng có vai trò gián tiếp, là điều kiện vật chất và môi trường cần thiết để tư bản khả biến tạo ra giá trị thặng dư."
      },
      {
        "id": "e4_q4",
        "num": 4,
        "question": "Quan hệ cung cầu chỉ ảnh hưởng đến giá cả, không ảnh hưởng đến giá trị của hàng hóa.",
        "answer": true,
        "explanation": "Giá trị hàng hóa do hao phí lao động xã hội cần thiết quyết định; quan hệ cung - cầu chỉ tác động làm giá cả thị trường biến động xoay quanh giá trị chứ không làm thay đổi giá trị hàng hóa."
      },
      {
        "id": "e4_q5",
        "num": 5,
        "question": "Việc tăng cấu tạo hữu cơ của tư bản sẽ góp phần giải quyết nhiều công ăn việc làm cho xã hội, góp phần làm giảm tỷ lệ thất nghiệp.",
        "answer": false,
        "explanation": "Khi cấu tạo hữu cơ (c/v) tăng, tỷ trọng tư bản bất biến (máy móc, thiết bị) tăng nhanh hơn tư bản khả biến (sức lao động), dẫn đến cầu sức lao động giảm tương đối và làm tăng tỷ lệ thất nghiệp."
      },
      {
        "id": "e4_q6",
        "num": 6,
        "question": "Nền kinh tế thị trường định hướng xã hội chủ nghĩa ở Việt Nam không bao hàm những đặc điểm chung của kinh tế thị trường.",
        "answer": false,
        "explanation": "Kinh tế thị trường định hướng XHCN ở Việt Nam vừa mang đầy đủ những đặc điểm và quy luật chung của kinh tế thị trường thế giới, vừa có những đặc trưng riêng phù hợp với định hướng XHCN."
      },
      {
        "id": "e4_q7",
        "num": 7,
        "question": "Trong chủ nghĩa tư bản độc quyền, các xí nghiệp khi tham gia tổ chức độc quyền Cartel và Trust có điểm giống nhau là đều độc lập về lưu thông hàng hóa.",
        "answer": false,
        "explanation": "Vì ở Các-ten (Cartel) các xí nghiệp tham gia vẫn giữ độc lập về sản xuất và lưu thông, còn ở Tờ-rớt (Trust) các xí nghiệp mất độc lập cả về sản xuất và lưu thông nên hai hình thức này không giống nhau ở điểm này.",
        "showMonopolyTable": true
      }
    ]
  },
  {
    "id": "exam_prev_01",
    "title": "Đề các kỳ trước - Đề 01",
    "semester": "Các kỳ trước",
    "code": "Đề 01",
    "durationMinutes": 15,
    "questions": [
      {
        "id": "e5_q1",
        "num": 1,
        "question": "Giá trị hàng hóa không phải do thuộc tính tự nhiên của hàng hóa quyết định.",
        "answer": true,
        "explanation": "Thuộc tính tự nhiên chỉ quyết định giá trị sử dụng; còn giá trị hàng hóa là thuộc tính xã hội, do hao phí lao động xã hội của người sản xuất kết tinh trong hàng hóa quyết định."
      },
      {
        "id": "e5_q2",
        "num": 2,
        "question": "Quy luật kinh tế có tính chất khách quan, do đó chúng tác động không cần thông qua hoạt động kinh tế của con người.",
        "answer": false,
        "explanation": "Quy luật kinh tế mang tính khách quan nhưng khác với quy luật tự nhiên ở chỗ quy luật kinh tế chỉ phát huy tác dụng thông qua các hoạt động kinh tế của con người.",
        "showLawTable": true
      },
      {
        "id": "e5_q3",
        "num": 3,
        "question": "Phương pháp sản xuất giá trị thặng dư tuyệt đối là phương pháp làm giảm thời gian lao động tất yếu, vì vậy làm cho mức độ khai thác sức lao động sẽ không đổi.",
        "answer": false,
        "explanation": "Sản xuất giá trị thặng dư tuyệt đối không làm giảm thời gian lao động tất yếu mà kéo dài ngày lao động (hoặc tăng cường độ lao động), qua đó làm tăng mức độ khai thác sức lao động (m' tăng)."
      },
      {
        "id": "e5_q4",
        "num": 4,
        "question": "Trong quá trình lao động, bằng lao động sống của mình, người lao động không phải tạo ra toàn bộ giá trị của hàng hóa.",
        "answer": true,
        "explanation": "Giá trị hàng hóa G = c + (v + m). Bằng lao động sống, người lao động tạo ra giá trị mới (v + m); còn phần giá trị cũ (c) là lao động quá khứ kết tinh trong tư liệu sản xuất được chuyển dịch vào sản phẩm."
      },
      {
        "id": "e5_q5",
        "num": 5,
        "question": "Tích tụ và tập trung tư bản đều làm tăng quy mô tư bản cá biệt và tư bản xã hội.",
        "answer": false,
        "explanation": "Cả hai đều làm tăng quy mô tư bản cá biệt, nhưng chỉ có tích tụ tư bản mới làm tăng quy mô tư bản xã hội; tập trung tư bản không làm tăng quy mô tư bản xã hội.",
        "showTbTable": true
      },
      {
        "id": "e5_q6",
        "num": 6,
        "question": "Trong chủ nghĩa tư bản độc quyền, xuất khẩu tư bản chỉ được thực hiện dưới hình thức xuất khẩu hàng hóa.",
        "answer": false,
        "explanation": "Xuất khẩu tư bản là xuất khẩu giá trị ra nước ngoài, được thực hiện chủ yếu dưới hai hình thức là đầu tư trực tiếp (FDI) và đầu tư gián tiếp, không phải xuất khẩu hàng hóa."
      },
      {
        "id": "e5_q7",
        "num": 7,
        "question": "Nội dung của cuộc cách mạng công nghiệp lần thứ ba là sử dụng năng lượng điện và động cơ điện.",
        "answer": false,
        "explanation": "Sử dụng năng lượng điện và động cơ điện là nội dung của cuộc cách mạng công nghiệp lần thứ hai. Cách mạng công nghiệp lần thứ ba gắn với công nghệ thông tin, máy tính và tự động hóa sản xuất."
      }
    ]
  },
  {
    "id": "exam_prev_02",
    "title": "Đề các kỳ trước - Đề 02",
    "semester": "Các kỳ trước",
    "code": "Đề 02",
    "durationMinutes": 15,
    "questions": [
      {
        "id": "e6_q1",
        "num": 1,
        "question": "Giá cả là hình thức biểu hiện bằng hiện vật của giá trị hàng hóa.",
        "answer": false,
        "explanation": "Giá cả là hình thức biểu hiện bằng tiền của giá trị hàng hóa, không phải bằng hiện vật."
      },
      {
        "id": "e6_q2",
        "num": 2,
        "question": "Các phương pháp sản xuất giá trị thặng dư giống nhau ở chỗ đều làm cho thời gian lao động tất yếu giảm.",
        "answer": false,
        "explanation": "Chỉ có phương pháp sản xuất giá trị thặng dư tương đối mới làm giảm thời gian lao động tất yếu; phương pháp tuyệt đối giữ nguyên thời gian lao động tất yếu và kéo dài thời gian lao động."
      },
      {
        "id": "e6_q3",
        "num": 3,
        "question": "Khi cường độ lao động và thời gian lao động đều tăng và các nhân tố khác không đổi thì giá trị của một đơn vị hàng hóa không đổi.",
        "answer": true,
        "explanation": "Tăng cường độ lao động hay kéo dài thời gian lao động đều làm tổng lượng sản phẩm và tổng lượng giá trị tăng theo cùng tỷ lệ, nên giá trị của một đơn vị hàng hóa không đổi.",
        "showGTable": true
      },
      {
        "id": "e6_q4",
        "num": 4,
        "question": "Trong chủ nghĩa tư bản độc quyền, tư bản tài chính là sự kết hợp giữa tư bản ngân hàng với các nhà tư bản trong công nghiệp.",
        "answer": false,
        "explanation": "Tư bản tài chính là sự dung hợp (kết hợp) giữa các tổ chức độc quyền ngân hàng với các tổ chức độc quyền công nghiệp, chứ không phải giữa tư bản ngân hàng và tư bản công nghiệp thông thường."
      },
      {
        "id": "e6_q5",
        "num": 5,
        "question": "Tư bản bất biến không phải gồm toàn bộ tư bản cố định và tư bản lưu động.",
        "answer": true,
        "explanation": "Tư bản bất biến (c) chỉ gồm tư bản cố định (c1) và một phần tư bản lưu động (c2 - nguyên, nhiên, vật liệu); phần tiền lương (v - tư bản khả biến) thuộc tư bản lưu động nhưng không thuộc tư bản bất biến."
      },
      {
        "id": "e6_q6",
        "num": 6,
        "question": "Cấu tạo hữu cơ của tư bản tăng lên tức là tư bản bất biến (c) và tư bản khả biến (v) đều tăng tương đối và tăng tuyệt đối.",
        "answer": false,
        "explanation": "Cấu tạo hữu cơ (c/v) tăng lên nghĩa là tư bản bất biến (c) tăng nhanh hơn tư bản khả biến (v), tức c tăng tương đối còn v giảm tương đối so với c."
      },
      {
        "id": "e6_q7",
        "num": 7,
        "question": "Đặc trưng của kinh tế thị trường định hướng xã hội chủ nghĩa là tồn tại nhiều thành phần kinh tế, trong đó thành phần kinh tế tư nhân không phải là thành phần kinh tế giữ vai trò chủ đạo.",
        "answer": true,
        "explanation": "Trong nền kinh tế thị trường định hướng XHCN ở Việt Nam có nhiều thành phần kinh tế, trong đó kinh tế nhà nước giữ vai trò chủ đạo, còn kinh tế tư nhân là một động lực quan trọng."
      }
    ]
  }
];

const FORMULAS = [
  {
    "num": 1,
    "name": "Giá trị hàng hóa",
    "formula": "G = c + v + m",
    "note": "c: tư bản bất biến; v: tư bản khả biến; m: giá trị thặng dư"
  },
  {
    "num": 2,
    "name": "Giá trị hàng hóa trong năm khi có khấu hao",
    "formula": "G = khc1 + c2 + v + m",
    "note": "khc1: khấu hao tư bản cố định (c1) trong 1 năm; c2: nguyên, nhiên, vật liệu"
  },
  {
    "num": 3,
    "name": "Khối lượng tiền cần thiết cho lưu thông",
    "formula": "M = (P · Q) / V",
    "note": "P: mức giá cả; Q: khối lượng hàng hóa; V: số vòng lưu thông của tiền"
  },
  {
    "num": 4,
    "name": "Khối lượng tiền cần thiết cho lưu thông (có bán chịu, khấu trừ)",
    "formula": "M = [P · Q − (G1 + G2) + G3] / V",
    "note": "G1: tổng giá cả hàng bán chịu; G2: tổng giá cả hàng khấu trừ; G3: tổng giá cả hàng đến kỳ thanh toán"
  },
  {
    "num": 5,
    "name": "Tốc độ chu chuyển của tư bản",
    "formula": "n = CH / ch",
    "note": "CH: thời gian của 1 năm; ch: thời gian 1 vòng chu chuyển"
  },
  {
    "num": 6,
    "name": "Tỷ suất giá trị thặng dư",
    "formula": "m' = (m / v) · 100%  |  m' = (t' / t) · 100%",
    "note": "t': thời gian lao động thặng dư; t: thời gian lao động tất yếu"
  },
  {
    "num": 7,
    "name": "Lưu thông hàng hóa giản đơn",
    "formula": "H − T − H'",
    "note": ""
  },
  {
    "num": 8,
    "name": "Lưu thông tư bản",
    "formula": "T − H − T'",
    "note": ""
  },
  {
    "num": 9,
    "name": "Thời gian lao động",
    "formula": "t + t'",
    "note": "Tổng thời gian lao động = t + t' (hay 1 = t + t' theo tỷ lệ)"
  },
  {
    "num": 10,
    "name": "Tư bản bất biến sau tích lũy",
    "formula": "c_sau = c + Δc",
    "note": "Δc: tư bản bất biến phụ thêm"
  },
  {
    "num": 11,
    "name": "Tư bản khả biến sau tích lũy",
    "formula": "v_sau = v_đầu + Δv",
    "note": "Δv: tư bản khả biến phụ thêm"
  },
  {
    "num": 12,
    "name": "Tỷ suất lợi nhuận",
    "formula": "p' = [m / (c + v)] · 100%",
    "note": ""
  },
  {
    "num": 13,
    "name": "Lợi nhuận",
    "formula": "p = p' · k",
    "note": ""
  },
  {
    "num": 14,
    "name": "Tỷ suất lợi nhuận bình quân",
    "formula": "p̄' = [∑(m) / ∑(c + v)] · 100%",
    "note": ""
  },
  {
    "num": 15,
    "name": "Lợi nhuận bình quân",
    "formula": "p̄ = p̄' · k",
    "note": ""
  },
  {
    "num": 16,
    "name": "Tỷ suất lợi tức",
    "formula": "z' = (Z / TB cho vay) · 100%",
    "note": ""
  },
  {
    "num": 17,
    "name": "Chi phí sản xuất (chi phí hàng hóa)",
    "formula": "k = c + v  (hoặc k = khc1 + c2 + v)",
    "note": ""
  },
  {
    "num": 18,
    "name": "Giá cả sản xuất",
    "formula": "Giá cả sx = k + p̄",
    "note": ""
  },
  {
    "num": 19,
    "name": "Cấu tạo hữu cơ của tư bản",
    "formula": "c / v = a / b",
    "note": "c: tư bản bất biến; v: tư bản khả biến"
  }
];

const CALC_PROBLEMS = [
  {
    "id": "calc_1",
    "badge": "Bài 1 (Ngành may mặc 2015)",
    "title": "Bài 1: Xác định tư bản bất biến, khả biến, cố định, lưu động, cơ cấu G, c/v và tích lũy",
    "promptHtml": "\n          <p>Một doanh nghiệp tư bản ngành may mặc có số liệu về chi phí sản xuất trong năm 2015 như sau:</p>\n          <ul>\n            <li>Khấu hao máy móc, thiết bị mỗi năm: <strong>3,5 triệu USD</strong>.</li>\n            <li>Chi phí cho nguyên liệu, vật liệu phụ, nhiên liệu: <strong>3 triệu USD</strong>, ba tháng mua một lần.</li>\n            <li>Khấu hao kho tàng, nhà xưởng, các công trình khác phục vụ cho sản xuất mỗi năm: <strong>2,5 triệu USD</strong>.</li>\n            <li>Trả lương công nhân và lao động quản lí một tháng: <strong>0,5 triệu USD</strong>.</li>\n          </ul>\n          <p><strong>Yêu cầu:</strong></p>\n          <ol>\n            <li>Xác định giá trị tư bản bất biến, giá trị tư bản khả biến và giá trị tư bản cố định, giá trị tư bản lưu động mà doanh nghiệp đã chi phí trong năm.</li>\n            <li>Xác định cơ cấu giá trị của tổng số hàng hóa được sản xuất trong năm và cấu tạo hữu cơ của tư bản (biết rằng thời gian lao động thặng dư gấp 1,2 lần thời gian lao động tất yếu và tư bản cố định có thời gian sử dụng là 15 năm).</li>\n            <li>Xác định giá trị mỗi sản phẩm biết rằng mỗi năm sản xuất được 100.000 sản phẩm.</li>\n            <li>Giả định cấu tạo hữu cơ của tư bản không đổi, nếu doanh nghiệp dành 50% giá trị thặng dư để tích lũy, mở rộng sản xuất cho năm 2016 thì lượng tư bản bất biến và tư bản khả biến phụ thêm là bao nhiêu?</li>\n          </ol>\n        ",
    "solutionHtml": "\n          <p><strong>Tóm tắt:</strong></p>\n          <ul>\n            <li>khc1 (máy móc, thiết bị)/năm = 3,5 triệu USD; khc1 (kho tàng, nhà xưởng)/năm = 2,5 triệu USD ⇒ <strong>khc1 = 3,5 + 2,5 = 6 triệu USD/năm</strong></li>\n            <li>Chi phí c2 / 3 tháng = 3 triệu ⇒ <strong>c2 = 3 × 4 = 12 triệu USD/năm</strong></li>\n            <li>v / 1 tháng = 0,5 triệu ⇒ <strong>v = 0,5 × 12 = 6 triệu USD/năm</strong></li>\n          </ul>\n          <p><strong>1/</strong></p>\n          <ul>\n            <li>Giá trị tư bản bất biến đã chi phí trong năm: khc1 + c2 = 6 + 12 = <strong>18 triệu USD</strong></li>\n            <li>Giá trị tư bản khả biến: v = <strong>6 triệu USD</strong></li>\n            <li>Giá trị tư bản cố định (khấu hao trong năm): khc1 = <strong>6 triệu USD</strong></li>\n            <li>Giá trị tư bản lưu động: c2 + v = 12 + 6 = <strong>18 triệu USD</strong></li>\n          </ul>\n          <p><strong>2/</strong></p>\n          <ul>\n            <li>Ta có: t' = 1,2t ⇒ m' = (t'/t) · 100% = 120% ⇒ m = m' · v = 1,2 · 6 = <strong>7,2 triệu USD</strong></li>\n            <li>c1 có thời gian sử dụng 15 năm ⇒ c1 = khc1 · 15 = 6 · 15 = 90 triệu USD</li>\n            <li>Cơ cấu giá trị tổng số hàng hóa trong năm: G = khc1 + c2 + v + m = 6 + 12 + 6 + 7,2 = <strong>31,2 triệu USD</strong></li>\n            <li>Cấu tạo hữu cơ: c / v = (c1 + c2) / v = (khc1 · 15 + c2) / v = (6 · 15 + 12) / 6 = <strong>17/1</strong></li>\n          </ul>\n          <p><strong>3/</strong> Giá trị mỗi sản phẩm = G / 100.000 = (31,2 · 10<sup>6</sup>) / 100.000 = <strong>312 USD/sản phẩm</strong></p>\n          <p><strong>4/</strong> Phần m dùng để tích lũy = 50% · m = 0,5 · 7,2 = <strong>3,6 triệu USD</strong></p>\n          <ul>\n            <li>Ta có: Δc + Δv = 3,6 và Δc / Δv = 17/1</li>\n            <li>⇒ Δv = 3,6 / 18 = <strong>0,2 triệu USD</strong>; Δc = 3,6 − 0,2 = <strong>3,4 triệu USD</strong></li>\n          </ul>\n        "
  },
  {
    "id": "calc_2",
    "badge": "Bài 2",
    "title": "Bài 2: Doanh nghiệp sản xuất ti vi",
    "promptHtml": "\n          <p>Một doanh nghiệp tư bản sản xuất ti vi có giá trị thặng dư được sản xuất mỗi năm là <strong>2250 đơn vị tiền tệ</strong>; thời gian lao động tất yếu của công nhân trong doanh nghiệp bằng <strong>4/7 thời gian lao động</strong>; giá trị tư bản bất biến chiếm <strong>6,3/7,5 tổng giá trị tư bản</strong>.</p>\n          <p><strong>Yêu cầu:</strong></p>\n          <ol>\n            <li>Xác định tỉ suất giá trị thặng dư và cấu tạo hữu cơ của tư bản.</li>\n            <li>Xác định giá trị của một đơn vị hàng hóa, biết rằng tư bản cố định chiếm 80% giá trị tư bản bất biến, được sử dụng trong 12 năm và năng suất lao động của doanh nghiệp là 2500 sản phẩm/năm (giả sử giá cả bằng giá trị).</li>\n            <li>Giá trị thặng dư thu được trong năm được doanh nghiệp sử dụng cho tích lũy tư bản là 65%. Hãy xác định quy mô tư bản bất biến và tư bản khả biến sau khi tích lũy với cấu tạo hữu cơ của tư bản không thay đổi.</li>\n            <li>Tỷ suất lợi nhuận của tư bản sau khi tích lũy tư bản thay đổi thế nào so với trước khi tích lũy nếu tỷ suất giá trị thặng dư sau tích lũy tư bản là 90%?</li>\n          </ol>\n        ",
    "solutionHtml": "\n          <p><strong>Tóm tắt:</strong> m = 2.250 (đơn vị tiền tệ); t = (4/7)(t + t'); c = (6,3/7,5)(c + v)</p>\n          <p><strong>1/</strong></p>\n          <ul>\n            <li>t = (4/7)(t + t') ⇒ t' = (3/7)(t + t') ⇒ t'/t = 3/4 ⇒ m' = (t'/t) · 100% = <strong>75%</strong></li>\n            <li>c = (6,3/7,5)(c + v) = 0,84(c + v) ⇒ 0,16c = 0,84v ⇒ <strong>c/v = 21/4 = 5,25</strong></li>\n          </ul>\n          <p><strong>2/</strong></p>\n          <ul>\n            <li>m' = (m/v) · 100% ⇒ v = m / m' = 2.250 / 75% = <strong>3.000</strong> ⇒ c = 5,25 · v = 5,25 · 3.000 = <strong>15.750</strong></li>\n            <li>c1 = 80% · c = 12.600 ⇒ khc1 = 12.600 / 12 = <strong>1.050</strong>; c2 = 20% · c = <strong>3.150</strong></li>\n            <li>Tổng giá trị hàng hóa trong năm: G = khc1 + c2 + v + m = 1.050 + 3.150 + 3.000 + 2.250 = <strong>9.450</strong></li>\n            <li>Giá trị 1 sản phẩm = G / 2.500 = 9.450 / 2.500 = <strong>3,78 (đơn vị tiền tệ/sản phẩm)</strong></li>\n          </ul>\n          <p><strong>3/</strong></p>\n          <ul>\n            <li>Phần m dùng để tích lũy = 65% · m = 0,65 · 2.250 = <strong>1.462,5</strong></li>\n            <li>Ta có: Δc + Δv = 1.462,5 và Δc / Δv = 5,25 ⇒ Δv = 1.462,5 / 6,25 = <strong>234</strong>; Δc = 1.462,5 − 234 = <strong>1.228,5</strong></li>\n            <li>c_sau = c + Δc = 15.750 + 1.228,5 = <strong>16.978,5</strong>; v_sau = v_đầu + Δv = 3.000 + 234 = <strong>3.234</strong></li>\n          </ul>\n          <p><strong>4/</strong></p>\n          <ul>\n            <li>Trước tích lũy: p' (cũ) = [m / (c + v)] · 100% = [2.250 / (15.750 + 3.000)] · 100% = <strong>12%</strong></li>\n            <li>Sau tích lũy (m' mới = 90%): m (mới) = m' · v_sau = 90% · 3.234 = 2.910,6</li>\n            <li>p' (mới) = [2.910,6 / (16.978,5 + 3.234)] · 100% = (2.910,6 / 20.212,5) · 100% = <strong>14,4%</strong></li>\n            <li>⇒ p' mới <strong>tăng 2,4%</strong> so với p' cũ</li>\n          </ul>\n        "
  },
  {
    "id": "calc_3",
    "badge": "Bài 3",
    "title": "Bài 3: Tính tỷ suất lợi nhuận bình quân, lợi nhuận bình quân và giá cả sản xuất",
    "promptHtml": "\n          <p>Giả sử trong xã hội có các ngành sản xuất:</p>\n          <ul>\n            <li><strong>Ngành A:</strong> tư bản bất biến là 12994 và chiếm tỷ lệ 7,3/8,5 tổng giá trị tư bản; thời gian lao động thặng dư gấp 1,35 lần thời gian lao động tất yếu.</li>\n            <li><strong>Ngành B:</strong> tư bản đầu tư: 11130; tỉ suất lợi nhuận 26%.</li>\n            <li><strong>Ngành C:</strong> tư bản đầu tư: 12282, tỷ suất lợi nhuận là 32%.</li>\n          </ul>\n          <p><strong>Hãy:</strong></p>\n          <ol>\n            <li>Xác định tỷ suất lợi nhuận bình quân của xã hội.</li>\n            <li>Xác định lợi nhuận bình quân và giá cả sản xuất của mỗi ngành. <em>(Giả định tư bản cố định chuyển hết giá trị vào sản phẩm)</em></li>\n          </ol>\n        ",
    "solutionHtml": "\n          <p><strong>1/ Tỷ suất lợi nhuận bình quân của xã hội (p̄'):</strong></p>\n          <ul>\n            <li>Ngành A: m' = (t'/t) · 100% = 135%; c = (7,3/8,5)(c + v) ⇒ c/v = 73/12 ⇒ v = <strong>2.136</strong>; c + v = <strong>15.130</strong> ⇒ m (ngành A) = v · m' = 2.136 · 135% = <strong>2.883,6</strong></li>\n            <li>Ngành B: m (ngành B) = p' · (c + v) = 26% · 11.130 = <strong>2.893,8</strong></li>\n            <li>Ngành C: m (ngành C) = p' · (c + v) = 32% · 12.282 = <strong>3.930,24</strong></li>\n            <li>∑(c + v) = 15.130 + 11.130 + 12.282 = <strong>38.542</strong>; ∑(m) = 2.883,6 + 2.893,8 + 3.930,24 = <strong>9.707,64</strong></li>\n            <li>p̄' = [∑(m) / ∑(c + v)] · 100% = (9.707,64 / 38.542) · 100% ≈ <strong>25,19%</strong></li>\n          </ul>\n          <p><strong>2/ Lợi nhuận bình quân (p̄ = p̄' · k) và Giá cả sx (Giá cả sx = k + p̄), với k = c + v:</strong></p>\n          <ul>\n            <li>Ngành A: p̄ = p̄' · k = 25,187% · 15.130 ≈ <strong>3.810,82</strong>; Giá cả sx = 15.130 + 3.810,82 = <strong>18.940,82</strong></li>\n            <li>Ngành B: p̄ = p̄' · k = 25,187% · 11.130 ≈ <strong>2.803,33</strong>; Giá cả sx = 11.130 + 2.803,33 = <strong>13.933,33</strong></li>\n            <li>Ngành C: p̄ = p̄' · k = 25,187% · 12.282 ≈ <strong>3.093,49</strong>; Giá cả sx = 12.282 + 3.093,49 = <strong>15.375,49</strong></li>\n          </ul>\n        "
  },
  {
    "id": "calc_4",
    "badge": "Bài 4",
    "title": "Bài 4: Doanh nghiệp tư bản năm 2018 & 2019",
    "promptHtml": "\n          <p>Một doanh nghiệp tư bản có tổng số tư bản vào năm 2018 là <strong>1560 tỷ đồng</strong>, giá trị tư bản cố định chiếm <strong>40% giá trị tư bản</strong> và được sử dụng trong <strong>16 năm</strong>; giá trị nguyên, nhiên liệu sử dụng gấp <strong>5 lần</strong> giá trị tiền lương trả cho công nhân trong năm; thời gian lao động thặng dư gấp <strong>1,5 lần</strong> thời gian lao động tất yếu; tỷ lệ giá trị thặng dư dành cho tiêu dùng là <strong>40%</strong>, số còn lại sử dụng cho tích lũy tư bản mở rộng sản xuất vào năm 2019.</p>\n          <p><strong>Hãy:</strong></p>\n          <ol>\n            <li>Xác định tổng giá trị tư bản bất biến của doanh nghiệp và cấu tạo hữu cơ của tư bản.</li>\n            <li>Xác định tổng chi phí sản xuất và tổng giá trị hàng hóa mà doanh nghiệp sản xuất ra trong năm 2018 (giả sử giá cả bằng giá trị).</li>\n            <li>Xác định quy mô tư bản bất biến và tư bản khả biến năm 2019 so với cấu tạo hữu cơ của tư bản không thay đổi.</li>\n          </ol>\n        ",
    "solutionHtml": "\n          <p><strong>Tóm tắt:</strong> c + v = 1.560 (tỷ đồng); c1 = 40%(c + v), thời gian sử dụng 16 năm; c2 = 5v; t' = 1,5t; phần m tiêu dùng = 40% m, phần m tích lũy = 60% m</p>\n          <p><strong>1/</strong></p>\n          <ul>\n            <li>c1 = 40% · 1.560 = <strong>624 (tỷ đồng)</strong></li>\n            <li>c + v = c1 + c2 + v = 1.560 ⇒ 624 + 5v + v = 1.560 ⇒ 6v = 936 ⇒ v = <strong>156 (tỷ đồng)</strong></li>\n            <li>c2 = 5 · 156 = <strong>780 (tỷ đồng)</strong> ⇒ <strong>c</strong> = c1 + c2 = 624 + 780 = <strong>1.404 (tỷ đồng)</strong></li>\n            <li><strong>c/v</strong> = 1.404 / 156 = <strong>9</strong> (hay 9/1)</li>\n          </ul>\n          <p><strong>2/</strong></p>\n          <ul>\n            <li>t' = 1,5t ⇒ m' = (t'/t) · 100% = 150% ⇒ m = v · m' = 156 · 150% = <strong>234 (tỷ đồng)</strong></li>\n            <li>khc1 = 624 / 16 = <strong>39 (tỷ đồng)</strong></li>\n            <li>Chi phí sản xuất: <strong>k</strong> = khc1 + c2 + v = 39 + 780 + 156 = <strong>975 (tỷ đồng)</strong></li>\n            <li>Giá trị hàng hóa: <strong>G</strong> = khc1 + c2 + v + m = 39 + 780 + 156 + 234 = <strong>1.209 (tỷ đồng)</strong></li>\n          </ul>\n          <p><strong>3/</strong></p>\n          <ul>\n            <li>Phần m dùng để tích lũy = 60% · 234 = <strong>140,4 (tỷ đồng)</strong></li>\n            <li>Ta có: Δc + Δv = 140,4 và Δc / Δv = 9 ⇒ Δv = <strong>14,04 (tỷ đồng)</strong>; Δc = <strong>126,36 (tỷ đồng)</strong></li>\n            <li><strong>c_sau (năm 2019)</strong> = c + Δc = 1.404 + 126,36 = <strong>1.530,36 (tỷ đồng)</strong></li>\n            <li><strong>v_sau (năm 2019)</strong> = v_đầu + Δv = 156 + 14,04 = <strong>170,04 (tỷ đồng)</strong></li>\n          </ul>\n        "
  },
  {
    "id": "calc_5",
    "badge": "Bài 5",
    "title": "Bài 5: Doanh nghiệp sản xuất sữa năm 2025",
    "promptHtml": "\n          <p>Chi phí sản xuất trong năm 2025 của một doanh nghiệp sản xuất sữa là <strong>200 tỷ đồng</strong>, giá trị tư bản cố định đầu tư là <strong>800 tỷ đồng</strong>; giá trị tiền lương trả cho công nhân bằng <strong>1/6 giá trị tư bản lưu động</strong>; thời gian lao động thặng dư gấp <strong>1,2 lần</strong> thời gian lao động tất yếu; tư bản cố định được sử dụng trong <strong>10 năm</strong>; giá trị thặng dư dành cho tiêu dùng trong năm 2025 là <strong>17 tỷ</strong>, số còn lại được sử dụng cho tích lũy tư bản, mở rộng sản xuất vào năm sau.</p>\n          <p><strong>Hãy:</strong></p>\n          <ol>\n            <li>Xác định tổng giá trị tư bản đầu tư của doanh nghiệp và cấu tạo hữu cơ của tư bản.</li>\n            <li>Xác định tổng giá trị hàng hóa mà doanh nghiệp sản xuất ra trong năm 2025 và tỷ suất lợi nhuận của doanh nghiệp (giả sử giá cả bằng giá trị).</li>\n            <li>Xác định quy mô tư bản bất biến và tư bản khả biến đầu tư năm sau với cấu tạo hữu cơ của tư bản không thay đổi.</li>\n          </ol>\n        ",
    "solutionHtml": "\n          <p><strong>Tóm tắt:</strong> k = 200 tỷ; c1 = 800 tỷ (10 năm); v = (1/6)(c2 + v); t' = 1,2t; phần m tiêu dùng = 17 tỷ</p>\n          <p><strong>1/</strong></p>\n          <ul>\n            <li>k = khc1 + c2 + v = 200; khc1 = 800 / 10 = <strong>80 (tỷ)</strong>; v = (1/6)(c2 + v) ⇒ c2 = 5v</li>\n            <li>⇒ c2 + v + 80 = 200 ⇒ 5v + v = 120 ⇒ v = <strong>20 (tỷ)</strong>; c2 = 120 − 20 = <strong>100 (tỷ)</strong></li>\n            <li>c = c1 + c2 = 800 + 100 = <strong>900 (tỷ)</strong> ⇒ <strong>c + v</strong> = 900 + 20 = <strong>920 (tỷ đồng)</strong></li>\n            <li><strong>c/v</strong> = 900 / 20 = <strong>45</strong> (hay 45/1)</li>\n          </ul>\n          <p><strong>2/</strong></p>\n          <ul>\n            <li>m = v · m' = 20 · (t'/t) · 100% = 20 · 120% = <strong>24 (tỷ)</strong></li>\n            <li><strong>G</strong> = khc1 + c2 + v + m = 80 + 100 + 20 + 24 = <strong>224 (tỷ đồng)</strong></li>\n            <li><strong>p'</strong> = [m / (c + v)] · 100% = (24 / 920) · 100% ≈ <strong>2,61%</strong></li>\n          </ul>\n          <p><strong>3/</strong></p>\n          <ul>\n            <li>Phần m dùng để tích lũy = 24 − 17 = <strong>7 (tỷ)</strong></li>\n            <li>Ta có: Δc + Δv = 7 và Δc / Δv = 45 ⇒ Δv ≈ <strong>0,152 (tỷ)</strong>; Δc ≈ <strong>6,848 (tỷ)</strong></li>\n            <li><strong>c_sau</strong> = c + Δc = 900 + 6,848 = <strong>906,848 (tỷ đồng)</strong></li>\n            <li><strong>v_sau</strong> = v_đầu + Δv = 20 + 0,152 = <strong>20,152 (tỷ đồng)</strong></li>\n          </ul>\n        "
  },
  {
    "id": "calc_6",
    "badge": "Bài 6 (1 điểm)",
    "title": "Bài 6: Tính tỷ suất lợi nhuận",
    "promptHtml": "\n          <p>Giả sử thời gian lao động thặng dư bằng <strong>1/3 thời gian lao động trong ngày</strong> và cấu tạo hữu cơ của tư bản là <strong>2,2/1</strong>. Hãy tính tỷ suất lợi nhuận bằng bao nhiêu?</p>\n        ",
    "solutionHtml": "\n          <ul>\n            <li>Ta có: t' = (1/3)(t + t') ⇒ t = (2/3)(t + t') ⇒ m' = (t'/t) · 100% = <strong>50%</strong> ⇒ m = 0,5v</li>\n            <li>c/v = 2,2/1 ⇒ c = 2,2v</li>\n            <li><strong>p'</strong> = [m / (c + v)] · 100% = [0,5v / (2,2v + v)] · 100% = (0,5 / 3,2) · 100% = <strong>15,625%</strong></li>\n          </ul>\n        "
  },
  {
    "id": "calc_7",
    "badge": "Bài 7 (1 điểm)",
    "title": "Bài 7: Tính cấu tạo hữu cơ của tư bản",
    "promptHtml": "\n          <p>Giả sử ta có tỷ suất giá trị thặng dư của một tư bản là <strong>80%</strong>, tỷ suất lợi nhuận là <strong>20%</strong> và giá cả của hàng hóa bằng giá trị của hàng hóa. Hãy tính cấu tạo hữu cơ của tư bản này bằng bao nhiêu?</p>\n        ",
    "solutionHtml": "\n          <ul>\n            <li>m' = (m/v) · 100% = 80% ⇒ m = 0,8v</li>\n            <li>p' = [m / (c + v)] · 100% = 20% ⇒ 0,8v / (c + v) = 0,2 ⇒ c + v = 4v ⇒ c = 3v</li>\n            <li><strong>c/v = 3/1</strong></li>\n          </ul>\n        "
  },
  {
    "id": "calc_8",
    "badge": "Bài 8",
    "title": "Bài 8: Doanh nghiệp tư bản A năm 2018 & 2019",
    "promptHtml": "\n          <p>Khấu hao tư bản cố định của một doanh nghiệp tư bản A trong năm 2018 là <strong>30 tỷ đồng</strong> và chiếm <strong>12% chi phí sản xuất</strong> trong năm; giá trị của nguyên, nhiên, vật liệu gấp <strong>4,5 lần</strong> giá trị của tiền lương mà doanh nghiệp chi phí trong năm; thời gian lao động thặng dư bằng <strong>2/3 thời gian lao động</strong>; tư bản cố định có thời gian sử dụng là <strong>16 năm</strong> (giả sử giá cả bằng giá trị).</p>\n          <p><strong>Yêu cầu:</strong></p>\n          <ol>\n            <li>Tính tổng giá trị tư bản mà doanh nghiệp đang sử dụng; chi phí sản xuất của doanh nghiệp trong năm 2018; giá trị hàng hóa của doanh nghiệp A trong năm 2018.</li>\n            <li>Giả sử doanh nghiệp A sử dụng 24 tỷ đồng giá trị thặng dư của năm 2018 cho tiêu dùng, số giá trị thặng dư còn lại được sử dụng cho tích lũy tư bản vào năm 2019. Hãy xác định giá trị tư bản bất biến và giá trị tư bản khả biến của doanh nghiệp A vào năm 2019 khi cấu tạo hữu cơ của tư bản không đổi.</li>\n            <li>Năm 2019, giả sử tỷ suất giá trị thặng dư tăng lên mức 250%, hãy cho biết tỷ suất lợi nhuận năm 2019 tăng thêm bao nhiêu so với tỷ suất lợi nhuận năm 2018.</li>\n          </ol>\n        ",
    "solutionHtml": "\n          <p><strong>Tóm tắt:</strong> khc1 = 30 tỷ = 12% k; c1 dùng 16 năm; c2 = 4,5v; t' = (2/3)(t + t')</p>\n          <p><strong>1/</strong></p>\n          <ul>\n            <li>Chi phí sản xuất năm 2018: <strong>k</strong> = 30 / 12% = <strong>250 (tỷ đồng)</strong></li>\n            <li>c1 = khc1 · 16 = 30 · 16 = <strong>480 (tỷ)</strong>; k = khc1 + c2 + v = 250 ⇒ 30 + 4,5v + v = 250 ⇒ 5,5v = 220 ⇒ v = <strong>40 (tỷ)</strong>; c2 = 4,5 · 40 = <strong>180 (tỷ)</strong></li>\n            <li>c = c1 + c2 = 480 + 180 = <strong>660 (tỷ)</strong> ⇒ <strong>c + v</strong> = 660 + 40 = <strong>700 (tỷ đồng)</strong></li>\n            <li>t' = (2/3)(t + t') ⇒ t = (1/3)(t + t') ⇒ m' = (t'/t) · 100% = 200% ⇒ m = v · m' = 40 · 200% = <strong>80 (tỷ đồng)</strong></li>\n            <li>Giá trị hàng hóa năm 2018: <strong>G</strong> = khc1 + c2 + v + m = 30 + 180 + 40 + 80 = <strong>330 (tỷ đồng)</strong></li>\n          </ul>\n          <p><strong>2/</strong></p>\n          <ul>\n            <li>Phần m dùng để tích lũy = 80 − 24 = <strong>56 (tỷ đồng)</strong>; c/v = 660 / 40 = <strong>16,5/1</strong></li>\n            <li>Ta có: Δc + Δv = 56 và Δc / Δv = 16,5/1 ⇒ Δv = 56 / 17,5 = <strong>3,2 (tỷ)</strong>; Δc = 16,5 · 3,2 = <strong>52,8 (tỷ)</strong></li>\n            <li><strong>c_sau (năm 2019)</strong> = c + Δc = 660 + 52,8 = <strong>712,8 (tỷ đồng)</strong></li>\n            <li><strong>v_sau (năm 2019)</strong> = v_đầu + Δv = 40 + 3,2 = <strong>43,2 (tỷ đồng)</strong></li>\n          </ul>\n          <p><strong>3/</strong></p>\n          <ul>\n            <li>p' (năm 2018) = (80 / 700) · 100% ≈ <strong>11,43%</strong></li>\n            <li>Năm 2019 (m' = 250%): m (năm 2019) = 250% · 43,2 = 108 tỷ ⇒ p' (năm 2019) = [108 / (712,8 + 43,2)] · 100% ≈ <strong>14,29%</strong></li>\n            <li>⇒ p' năm 2019 <strong>tăng thêm ≈ 2,86%</strong> (chính xác 20/7 %) so với năm 2018</li>\n          </ul>\n        "
  }
];
