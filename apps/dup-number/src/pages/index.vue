<script setup>
import { ref } from "vue";
// import $ from "~/service";

const numbers = ref([
  {
    name: "00",
    text: `<b>00:00</b><br/> Số 0 là biểu tượng của sự trống rỗng nhưng đồng thời nó còn mang ý nghĩa tiềm năng vô hạn. Có lẽ, vũ trụ và các thiên thần hộ mệnh đang muốn nhắn gửi đến bạn rằng, hãy rũ bỏ những gánh nặng đang tạo áp lực lên bản thân và tỉnh táo khi sắp phải đưa ra một quyết định quan trọng.`,
  },
  {
    name: "01",
    text: `<b>01:01</b><br/> Trong thần số học, số 1 đại diện cho tham vọng và khả năng lãnh đạo. Cho nên, nếu bạn vô tình thấy đồng hồ điểm 01:01, đây là lúc vũ trụ đang thôi thúc bạn quyết đoán hơn trong các kế hoạch của mình. Hơn nữa, đây có thể là dấu hiệu cho thấy ai đó đang để ý bạn, nhưng đồng thời cũng là dấu hiệu của sự cô lập và cô đơn.`,
    text2: `<b>01:10</b><br/> Con số này xuất hiện trên đồng hồ báo hiệu tình yêu và lòng tốt đang hiện hữu trong đời bạn, vì vậy hãy đón nhận những phước lành này với thái độ trân trọng và khiêm tốn để gia tăng thêm nhiều điều tích cực vào cuộc sống nhé. Hơn nữa, những trải nghiệm sắp tới trong cuộc sống sẽ luôn tràn ngập những điều tốt lành. `,
  },
  {
    name: "02",
    text: `<b>02:02</b><br/> Số 2 đại diện cho tính hai mặt, cho tình yêu, cho các cặp đôi và tình bạn. Trong trường hợp này, có thể mối quan hệ của bạn với ai đó đang trở nên căng thẳng. Nếu con số 02:02 liên tục xuất hiện trên đồng hồ của bạn, đây là lúc vũ trụ muốn nhắn gửi rằng, ai đó đang che giấu bí mật với bạn, vì vậy, hãy cảnh giác với những dấu hiệu mập mờ.`,
    text2: `<b>02:20</b><br/> Nếu bạn đang trông đợi một điều gì đó quan trọng, có thể là kết quả y khoa, phán quyết từ tòa án hoặc một lời hồi đáp quan trọng, và rồi bạn nhìn thấy con số này, chứng tỏ bạn đang sắp đón nhận những tin tốt lành. `,
  },
  {
    name: "03",
    text: `<b>03:03</b><br/> Nếu bạn nhìn thấy con số này trên đồng hồ, đây là thông điệp quan trọng dành cho bạn: đừng đặt quá nhiều niềm tin vào mọi người xung quanh. Số 3 là biểu tượng của sự thân thiện và khả năng giao tiếp, nhưng ở đây, vũ trụ đang muốn cảnh báo bạn về các mối quan hệ độc hại. Hãy tỉnh táo, đừng để bản thân lún sâu vào những tình huống đáng tiếc. `,
    text2: `<b>03:30</b><br/> Bạn là một người có sức hút, vì vậy, rất nhiều người tìm đến và muốn làm quen với bạn. Nhưng vì một lý do nào đó, bạn lại từ chối tất cả. Vũ trụ muốn nhắn gửi đến bạn, hãy nhìn nhận và quan sát những giá trị cần thiết cho cuộc sống của bạn, đừng để những lời khen ngợi của mọi người xung quanh làm bạn quên đi những điều đó.`,
  },
  {
    name: "04",
    text: `<b>04:04</b><br/> Con số này đại diện cho sự bạo lực, một lời cảnh báo hoặc một cuộc tranh giành quyền lực. Số 4 còn đại diện cho sự cứng nhắc và thiếu linh hoạt trong cuộc sống. Nếu bạn trông thấy con số này xuất hiện nhiều lần, bạn nên cảnh giác vì có thể ai đó đang mưu tính một chuyện không hay sau lưng bạn.`,
    text2: `<b>04:40</b><br/> Con số này có thể ngụ ý rằng, bạn là người làm tổn hại một mối quan hệ, chỉ vì bạn không còn cảm xúc hoặc đã phản bội lòng tin của đối phương. Đây cũng là tín hiệu nhắc nhở rằng bạn hãy sống thật chân thành với mọi người, vì đôi khi, chính sự phản bội của bạn sẽ làm hại ngược lại bạn. `,
  },
  {
    name: "05",
    text: `<b>05:05</b><br/> Con số này mang một ý nghĩa vô cùng thú vị: có thể có ai đó đang có tình cảm và cố gắng lấy lòng bạn. Ngoài ra, số 5 còn liên quan đến các ý tưởng lớn và mới mẻ. Tuy nhiên, đừng để các ý tưởng đó quá xa rời thực tế nhé.`,
    text2: `<b>05:50</b><br/> Một bất ngờ thú vị sắp sửa xuất hiện, điều này sẽ khiến cuộc sống thường nhật của bạn trở nên thú vị hơn gấp nhiều lần. Vì vậy, hãy mở rộng trái tim và đón nhận những dấu hiệu tích cực sắp tới nhé!`,
  },
  {
    name: "06",
    text: `<b>06:06</b><br/> Số 6 đại diện cho những người trung thành, nhạy cảm và giàu tình thương. Nếu bạn vô tình nhìn thấy con số này xuất hiện nhiều lần, đó là dấu hiệu vũ trụ đang muốn bạn dành nhiều tình thương cho bản thân hơn. Bên cạnh đó, có thể ai đó đang rất quan tâm đến bạn. `,
    // text2: `<b>01:10</b><br/> `,
  },
  {
    name: "07",
    text: `<b>07:07</b><br/> Số 7 là biểu tượng của sự thông minh và trí tuệ. Nếu bạn nhìn thấy con số này, vũ trụ đang nhắc nhở bạn hãy áp dụng thật hiệu quả những tri thức mà bạn có được vào cuộc sống. Hơn nữa, có ai đó xung quanh đang có cảm xúc đặc biệt với bạn, hãy chú ý xem đó là ai nhé.`,
    // text2: `<b>07:70</b><br/> `,
  },
  {
    name: "08",
    text: `<b>08:08</b><br/> Vũ trụ đang muốn nhắn gửi rằng, hãy là những ông vua và bà hoàng của chính cuộc đời bạn, bởi số 8 biểu trưng cho tiền tài, tham vọng và sự táo bạo. Bạn sắp sửa đối diện với một sự thay đổi lớn, nhưng đừng vội vàng cũng đừng quá nhẹ dạ cả tin, bởi mọi thứ có thể sẽ đi ngược lại những gì bạn mong đợi trong nháy mắt.`,
    // text2: `<b>08:80</b><br/> `,
  },
  {
    name: "09",
    text: `<b>09:09</b><br/> Số 9 là biểu tượng của tính nhân văn, lòng vị tha và chủ nghĩa lý tưởng. Khi con số này xuất hiện nghĩa là vũ trụ đang muốn bạn hãy yêu thương và cho đi nhiều hơn, đừng chỉ sống vì bản thân. Hơn nữa, bạn cũng sắp sửa đón nhận một tình bạn đẹp bước vào cuộc đời mình.`,
    // text2: `<b>09:90</b><br/> `,
  },
  {
    name: "10",
    text: `<b>10:10</b><br/> Nếu con số 10:10 xuất hiện lặp đi lặp lại trong cuộc sống, chứng tỏ tình yêu đang sắp đến với cuộc sống của bạn. Sự tự tin và vận may đang tìm đến, và vũ trụ muốn thông báo cho bạn rằng, ai đó đang có tình cảm với bạn, điều bạn cần làm là để ý và tìm ra hướng đi phù hợp cho mình.`,
    text2: `<b>10:01</b><br/> Đây có thể là dấu hiệu cho thấy crush hoặc một nửa của bạn đang nghĩ về một ai đó. Hãy để ý đến điều này và hành động sáng suốt để tránh để bản thân bị tổn thương nhé!`,
  },
  {
    name: "11",
    text: `<b>11:11</b><br/> Khi 4 con số 1 xuất hiện, đây là dấu hiệu tình cảm của bạn đang ở giai đoạn thăng hoa nhất. Bên cạnh đó, đây còn là dấu hiệu cho thấy bạn đang thu hút một điều tích cực đến với cuộc sống, nên bạn hãy cởi mở đón nhận và nắm bắt cơ hội nhé. Thế nhưng, vũ trụ cũng muốn gửi đến bạn một lời cảnh báo vì sắp tới có thể bạn sẽ phải chịu nhiều đau khổ.`,
    // text2: `<b>11:11</b><br/> `,
  },
  {
    name: "12",
    text: `<b>12:12</b><br/> Mong bạn hãy thật chú ý khi con số này xuất hiện, bởi đây là thời khắc phù hợp để đưa ra một điều ước. Ngoài ra, đây cũng là khoảnh khắc ẩn chứa tiềm năng vô hạn. Thông qua đây, vũ trụ muốn khuyên bạn rằng, hãy trau dồi trí tuệ và trực giác của mình để phát huy khả năng tiềm ẩn của bản thân một cách tốt nhất. `,
    text2: `<b>12:21</b><br/> Có ai đó đang lan truyền những điều không hay về bạn. Nếu con số này xuất hiện, hãy cẩn thận và để ý đến các mối quan hệ xung quanh, vì có thể ai đó đang âm thầm làm hại bạn. `,
  },
  {
    name: "13",
    text: `<b>13:13</b><br/> Con số lặp lại 13:13 là dấu hiệu cho thấy những ước mơ của bạn đã được lắng nghe và chúng sắp sửa trở thành hiện thực. Tất cả những cố gắng của bạn từ trước đến nay sẽ được đền đáp và bạn sẽ cảm thấy hài lòng với chính mình. Ngoài ra, bạn cũng nên dành thời gian để kết nối với đứa trẻ bên trong của mình và nhìn nhận sâu hơn về thế giới nội tâm. `,
    text2: `<b>13:31</b><br/> Nếu con số này xuất hiện, đây là dấu hiệu của một điềm dữ. Ý chí mạnh mẽ có thể giúp bạn vượt qua mọi hiểm nguy, tuy nhiên, bạn cũng cần nâng cao cảnh giác.`,
  },
  {
    name: "14",
    text: `<b>14:14</b><br/> Con số trên đại diện cho sự kiên định, bền bỉ và tự tin. Nếu bạn đang cảm thấy mệt mỏi hoặc chán nản vì thất bại, và rồi bạn nhìn thấy con số 14:14 xuất hiện, đây là dấu hiệu vũ trụ đang kêu gọi bạn hãy tiếp tục cố gắng, bởi vì sự kiên định chính là chìa khóa dẫn đến thành công. `,
    text2: `<b>14:41</b><br/> Khi bạn bắt gặp con số này, nghĩa là bạn sắp sửa có được một món quà, hay một vật phẩm vô cùng giá trị, có thể về mặt vật chất hoặc tinh thần, và nó sẽ giúp bạn cảm thấy hài lòng và hạnh phúc hơn trong cuộc sống.`,
  },
  {
    name: "15",
    text: `<b>15:15</b><br/> Khi con số này ngẫu nhiên đập vào mắt bạn nhiều lần, đây là dấu hiệu bạn nên ngừng viện lý do cho sự lười biếng của mình và hãy sống hết mình với những đam mê của bản thân. `,
    text2: `<b>15:51</b><br/> Con số này xuất hiện kèm theo một thông điệp từ vũ trụ: bạn đang tạo thiện cảm và khiến trái tim ai đó rung động. Người này rất muốn cùng bạn xây dựng một mối quan hệ dài lâu. `,
  },
  {
    name: "16",
    text: `<b>16:16</b><br/> Khi con số này xuất hiện trên đồng hồ, chứng tỏ bạn đang chất chứa quá nhiều sự tiêu cực trong người. Chừng nào bạn loại bỏ đi những cảm xúc tiêu cực, bạn sẽ thu hút những điều tốt đẹp và nhiều người đến với cuộc sống của bạn. `,
    // text2: `<b>16:16</b><br/> `,
  },
  {
    name: "17",
    text: `<b>17:17</b><br/> Con số này có thể là dấu hiệu cảnh báo mối quan hệ của bạn sẽ gặp trục trặc. Vũ trụ muốn nhắn gửi rằng, hãy tập trung vào sức mạnh tinh thần bên trong để vượt qua những vấn đề sắp sửa nảy sinh. `,
    // text2: `<b>17:17</b><br/> `,
  },
  {
    name: "18",
    text: `<b>18:18</b><br/> Đây là con số đại diện cho sự thấu hiểu về ý nghĩa của tình yêu, về những hy sinh và hạnh phúc trong một mối quan hệ. Thông điệp mà vũ trụ muốn gửi đến bạn thông qua con số này là hãy chín chắn hơn trong tình cảm và để mọi thứ diễn ra thật nhẹ nhàng. `,
    // text2: `<b>18:18</b><br/> `,
  },
  {
    name: "19",
    text: `<b>19:19</b><br/> Khi con số 19:19 xuất hiện, vũ trụ khuyên bạn hãy kiên nhẫn và để mọi thứ diễn ra một cách tự nhiên, rồi thành quả bạn nhận lại sẽ vô cùng xứng đáng. Hơn nữa, vũ trụ lúc nào cũng sẵn sàng lắng nghe những tâm tư và ước vọng của bạn. `,
    // text2: `<b>19:19</b><br/> `,
  },
  {
    name: "20",
    text: `<b>20:20</b><br/> Khi con số này xuất hiện cũng là lúc vũ trụ muốn nhắn gửi rằng: càng ít tỏ ra hào nhoáng, bạn sẽ càng dễ thu hút sự chú ý hơn. Ngoài ra, bạn đang được ai đó để ý và họ sẽ bày tỏ tình cảm chân thành với bạn.`,
    text2: `<b>20:02</b><br/> Bạn là một người tuyệt vời và giàu năng lượng, và ở một nơi nào đó trên thế giới, hoặc cũng có thể ở một nơi rất gần, có ai đó đang nhớ bạn da diết. Đó là những thông điệp gửi đến bạn khi con số 20:02 xuất hiện.`,
  },
  {
    name: "21",
    text: `<b>21:21</b><br/> Khi con số này xuất hiện tức là một điều gì đó lớn lao sắp sửa đến, có thể là một sự thay đổi mang đến thành công cho cuộc đời bạn. Hãy đón nhận phần thưởng này vì bạn đã nỗ lực hết mình trong những tháng ngày vừa qua. `,
    text2: `<b>21:12</b><br/> Khi con số này xuất hiện trên đồng hồ, hãy nghĩ đến vũ trụ, các thiên thần hộ mệnh và cả những đấng tối cao mà bạn luôn tin tưởng, bởi vì tất cả đều dõi theo để bảo vệ và dẫn đường cho bạn. Lúc này, kết nối của bạn và họ đang mạnh mẽ hơn bao giờ hết. `,
  },
  {
    name: "22",
    text: `<b>22:22</b><br/> Con số này có thể báo hiệu một cuộc gọi hay một cuộc nói chuyện đến từ người bạn yêu thương. Ngoài ra, thông qua con số này, vũ trụ khuyến khích bạn hãy cứ yêu thương và giúp đỡ mọi người, rồi bạn sẽ nhận được những điều xứng đáng với tấm lòng của mình. `,
    // text2: `<b>22:22</b><br/> `,
  },
  {
    name: "23",
    text: `<b>23:23</b><br/> Con số này là dấu hiệu cho thấy một nửa của bạn đang cần nhiều sự chú ý từ bạn hơn, họ muốn được ở gần và trò chuyện nhiều hơn cùng bạn. Ngoài ra, vũ trụ đang nhắc nhở bạn hãy cứ tin tưởng vào chính mình.`,
    text2: `<b>23:32</b><br/> Khi bạn nhìn thấy con số này ở thời điểm bạn đang dành tình cảm cho một ai đó, hãy cẩn thận vì họ không hề xem trọng cảm xúc của bạn. Đây là lúc vũ trụ khuyên bạn hãy yêu bản thân mình hơn và bạn xứng đáng nhận được sự trân trọng, chứ không phải thái độ xem thường từ người khác.`,
  },
]);
const number = ref(null);

onMounted(() => {
  // number.value = [];
  // for (const num in NUMBERS) {
  //   numbers.value.push(NUMBERS[num]);
  // }
  // number.value = numbers.value[0];
});
</script>

<template>
  <v-row class="pt-4 gap-1">
    <v-col cols="12" sm="6" md="4" offset-md="4" offset-sm="3">
      <v-autocomplete v-model="number" :items="numbers" dense chips small-chips clearable
        :item-value="($event) => $event" label="Number" item-title="name">
        <template #chip="{ props, item }">
          <v-chip v-bind="props" :text="item.raw.name"></v-chip>
        </template>
        <template v-slot:item="{ props, item }">
          <v-list-item v-bind="props" :title="item.raw.name"></v-list-item>
        </template>
      </v-autocomplete>
    </v-col>
    <v-col cols="12" lg="12">
      <v-card v-if="number">
        <v-card-text v-html="number.text"> </v-card-text>
        <v-card-text v-if="number.text2" v-html="number.text2"></v-card-text>
      </v-card>
    </v-col>
    <v-col cols="6" md="4" lg="3" v-for="item in numbers">
      <v-card>
        <v-card-text v-html="item.text"> </v-card-text>
        <v-card-text v-if="item.text2" v-html="item.text2">
        </v-card-text>
      </v-card>
    </v-col>
  </v-row>
</template>
