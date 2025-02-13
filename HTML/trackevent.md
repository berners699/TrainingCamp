## 埋点文档

```index.js```页面上报代码

```track-directive.js```事件上报代码

```track-router.js```页面路由字典

### 页面上报demo
```
this.$nextTick(() => {
// 埋点上报的方法
this.demofuc();
});

async demofuc() {
const userIfonFroms = {
'business_description': this.mainTitleDatas
};
this.$store.commit('trackevent/page/SET_TRACKEVENT_PARAMS', userIfonFroms);
const setTrackEventRes = await this.$utils.setTrackEventParamsToStorage(userIfonFroms);
if (setTrackEventRes) {
console.log(this.mainTitleDatas, '楼宇用能优化-栏目推荐值！！！！！');
console.log('数据已储存：：：', '楼宇用能优化-栏目推荐');
}
}
```

### 事件上报demo
```
<el-button 
v-trackEvent:gClick="{
trigger_uuid: '生成出来的36位的uuid', // 一定要放在第一位，方便查看
trigger_description:'登录', 
trigger_url: '',
trigger_type: '按钮'
}">
登录
</el-button>
```
```
<el-carousel-item v-for="(item, index) in carouselDatas" :key="index">
<div class="item" 
@click="openUrl(item)"
v-trackEvent:gClick="{
trigger_uuid: '生成出来的36位的uuid', // 一定要放在第一位，方便查看
trigger_description:'轮播图', 
trigger_url: item.linkUrl,
trigger_type: '链接'
}"
>
<ui-fast-dfs-img :src="item.url"/>
</div>
</el-carousel-item>
```

```
页面埋点参数及含义：
  'trackevent_path': '/about', // 链接路径
  'trackevent_app': 'app.about', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_guanyuwomen', // 业务栏目-编码
  'cloumn_description': '公共部分-关于我们', // 业务栏目-描述
  'business_description': '关于我们' // 业务描述
              'trackevent_description': '全局【页面埋点】基础数据上报', // 系统额外上报内容-说明
              'trackevent_app': appName, // 系统额外上报内容-应用名称
              'trackevent_path': pathName, // 系统额外上报内容-路径
              'start_time': timeRes && timeRes.startTimeFormat, // 页面上报内容-开始时间
              'stand_time': timeRes && timeRes.standardTime // 页面上报内容-停留时间
                  'trackevent_error_app': xxx // 埋点路由字典异常【缺少应用名称】
                  'trackevent_error_path': xxx // 埋点路由字典异常【缺少页面路径
          'user_name': currentUser?.loginName || '未登录用户',
          'user_phone': currentUser?.phone || '未登录用户',
          'sourceType': sessionStorage.getItem('sourceType') ? sessionStorage.getItem('sourceType') : '直接访问',
          'searchEngineType': sessionStorage.getItem('sourceType') ? sessionStorage.getItem('sourceType') : '直接访问'
          trackevent_pi' // 系统额外上报内容-返回当前显示的文档的完整URL
          trackevent_rf' // 系统额外上报内容-返回载入当前文档的文档的URL
          trackevent_rdm' // 系统额外上报内容-返回载入当前文档的文档的URL并且除掉http或者https协议
```
```
事件埋点参数及含义：
  'trackevent_path': '/about', // 链接路径
  'trackevent_app': 'app.about', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_guanyuwomen', // 业务栏目-编码
  'cloumn_description': '公共部分-关于我们', // 业务栏目-描述
  'business_description': '关于我们' // 业务描述
            'trackevent_description': '全局【事件埋点】基础数据上报', // 系统额外上报内容-说明
            'trackevent_path': pathName, // 系统额外上报内容-路径
            'trackevent_app': appName, // 系统额外上报内容-应用名称
            'trigger_time': currentTime, // 触发事件上报内容-当前时间
            'trigger_uuid': '', // 触发事件上报内容-uuid唯一值
            'trigger_description': '', // 触发事件上报内容-说明
            'trigger_url': '', // 触发事件上报内容-链接地址
            'trigger_type': '' // 触发事件上报内容-类型：按钮 || 链接
                  'trackevent_error_app': xxx // 埋点路由字典异常【缺少应用名称】
                  'trackevent_error_path': xxx // 埋点路由字典异常【缺少页面路径
          'user_name': currentUser?.loginName || '未登录用户',
          'user_phone': currentUser?.phone || '未登录用户',
          'sourceType': sessionStorage.getItem('sourceType') ? sessionStorage.getItem('sourceType') : '直接访问',
          'searchEngineType': sessionStorage.getItem('sourceType') ? sessionStorage.getItem('sourceType') : '直接访问'
          trackevent_pi' // 系统额外上报内容-返回当前显示的文档的完整URL
          trackevent_rf' // 系统额外上报内容-返回载入当前文档的文档的URL
          trackevent_rdm' // 系统额外上报内容-返回载入当前文档的文档的URL并且除掉http或者https协议
```
```
[
  {
    "ky": "PLZW5HH72V8Q",
    "pf": "H5",
    "id": "mc_14e54d20-eacf-4562-87f7-ed0604ee3e9e_id",
    "cui": "mc_14e54d20-eacf-4562-87f7-ed0604ee3e9e_cui",
    "ua": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/98.0.4758.109 Safari/537.36",
    "ev": {
      "cn": "unknown",
      "lg": "zh-cn",
      "sr": "890*844",
      "tz": -480,
      "os": "Mac/iOS",
      "av": ""
    },
    "ui": "mc_14e54d20-eacf-4562-87f7-ed0604ee3e9e_ui",
    "si": "3nbMfdYM2s1646375709303",
    "ts": 1646375819609,
    "pi": "https://www.greensgcc.com/sg-ead/energyAcademy",
    "rf": "https://www.greensgcc.com/",
    "et": "1000",
    "dm": "www.greensgcc.com",
    "rdm": "www.greensgcc.com/",
    "ei": "TRACKEVENT_CLICK",
    "kv": {
      "trackevent_description": "全局【事件埋点】基础数据上报",
      "trackevent_path": "/energyAcademy",
      "trackevent_app": "app.energyAcademy",
      "trigger_time": "2022-03-04 14:36:59",
      "trigger_uuid": "419bf4ba-025e-496f-abfa-d3843072fe49",
      "trigger_description": "能源学院首页-推荐课程详情按钮",
      "trigger_url": "",
      "trigger_type": "",
      "module_code": "energyAcademy",
      "module_description": "能源学院",
      "cloumn_code": "school_home",
      "cloumn_description": "能源学院",
      "business_description": "能源学院",
      "user_name": "guoyucloud",
      "user_phone": "132****0588",
      "sourceType": "直接访问",
      "searchEngineType": "直接访问"
    },
    "adt": "其他网站",
    "idx": 7
  },
  {
    "ky": "PLZW5HH72V8Q",
    "pf": "H5",
    "id": "mc_14e54d20-eacf-4562-87f7-ed0604ee3e9e_id",
    "cui": "mc_14e54d20-eacf-4562-87f7-ed0604ee3e9e_cui",
    "ua": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/98.0.4758.109 Safari/537.36",
    "ev": {
      "cn": "unknown",
      "lg": "zh-cn",
      "sr": "890*844",
      "tz": -480,
      "os": "Mac/iOS",
      "av": ""
    },
    "ui": "mc_14e54d20-eacf-4562-87f7-ed0604ee3e9e_ui",
    "si": "3nbMfdYM2s1646375709303",
    "ts": 1646375819725,
    "pi": "https://www.greensgcc.com/sg-ead/energyAcademy",
    "rf": "https://www.greensgcc.com/",
    "et": "1",
    "dm": "www.greensgcc.com",
    "rdm": "www.greensgcc.com/",
    "kv": {
      "trackevent_description": "全局【页面埋点】基础数据上报",
      "trackevent_app": "app.energyAcademy",
      "trackevent_path": "/energyAcademy",
      "start_time": "2022-03-04 14:35:46",
      "stand_time": 72.818,
      "module_code": "energyAcademy",
      "module_description": "能源学院",
      "cloumn_code": "school_home",
      "cloumn_description": "能源学院",
      "business_description": "能源学院",
      "user_name": "guoyucloud",
      "user_phone": "132****0588",
      "sourceType": "直接访问",
      "searchEngineType": "直接访问"
    },
    "adt": "其他网站",
    "idx": 8
  }
]
```
```angular2html
export const trackEventRouterDict = [ {
  'route_uuid': 'cfa3e6df-f077-4a7a-a864-4ce7415d4166', // 路由唯一标识
  'trackevent_path': '/cropper', // 链接路径
  'trackevent_app': 'app.demo', // 模块名
  'module_code': 'module_code-demo', // 业务模块编码
  'module_description': 'module_description-demo', // 业务模块描述
  'cloumn_code': 'cloumn_code-demo_cropper', // 业务栏目-编码
  'cloumn_description': 'cloumn_description-demo_cropper', // 业务栏目-描述
  'business_description': 'business_description-demo_cropper' // 业务描述
}, {
  'route_uuid': '7afc4123-f80a-45e4-af4c-2fb9d9ad01de', // 路由唯一标识
  'trackevent_path': '/portal/ui/portal-ui-demo', // 链接路径
  'trackevent_app': 'app.demo', // 模块名
  'module_code': 'module_code-demo', // 业务模块编码
  'module_description': 'module_description-demo', // 业务模块描述
  'cloumn_code': 'cloumn_code-demo_portal-ui-demo', // 业务栏目-编码
  'cloumn_description': 'cloumn_description-demo_portal-ui-demo', // 业务栏目-描述
  'business_description': 'business_description-demo_portal-ui-demo' // 业务描述
}, {
  'route_uuid': '65baeb4d-aeb3-4535-8ec4-673339584173', // 路由唯一标识
  'trackevent_path': '/portal/ui/layout-ui-demo', // 链接路径
  'trackevent_app': 'app.demo', // 模块名
  'module_code': 'module_code-demo', // 业务模块编码
  'module_description': 'module_description-demo', // 业务模块描述
  'cloumn_code': 'cloumn_code-demo_layout-ui-demo', // 业务栏目-编码
  'cloumn_description': 'cloumn_description-demo_layout-ui-demo', // 业务栏目-描述
  'business_description': 'business_description-demo_layout-ui-demo' // 业务描述
}, {
  'route_uuid': '5761a948-d932-4b27-91b6-b90c0656289c', // 路由唯一标识
  'trackevent_path': '/gray', // 链接路径
  'trackevent_app': 'app.demo', // 模块名
  'module_code': 'module_code-demo', // 业务模块编码
  'module_description': 'module_description-demo', // 业务模块描述
  'cloumn_code': 'cloumn_code-demo_gray', // 业务栏目-编码
  'cloumn_description': 'cloumn_description-demo_gray', // 业务栏目-描述
  'business_description': 'business_description-demo_gray' // 业务描述
}, {
  'route_uuid': '89334bc2-86d3-43cf-93f6-9edea0eb5a7f', // 路由唯一标识
  'trackevent_path': '/', // 链接路径
  'trackevent_app': 'app.demo', // 模块名
  'module_code': 'module_code-demo', // 业务模块编码
  'module_description': 'module_description-demo', // 业务模块描述
  'cloumn_code': 'cloumn_code-demo_index', // 业务栏目-编码
  'cloumn_description': 'cloumn_description-demo_index', // 业务栏目-描述
  'business_description': 'business_description-demo_index' // 业务描述
}, {
  'route_uuid': '74b16e07-6ed5-452b-8f85-ce17eb989fbf', // 路由唯一标识
  'trackevent_path': '/about', // 链接路径
  'trackevent_app': 'app.about', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_guanyuwomen', // 业务栏目-编码
  'cloumn_description': '公共部分-关于我们', // 业务栏目-描述
  'business_description': '公共部分关于我们' // 业务描述
}, {
  'route_uuid': '59037351-e8f8-42e8-ad3d-3034c4f7c08b', // 路由唯一标识
  'trackevent_path': '/about/contactUs', // 链接路径
  'trackevent_app': 'app.about', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_lianxiwomen', // 业务栏目-编码
  'cloumn_description': '公共部分-联系我们', // 业务栏目-描述
  'business_description': '公共部分联系我们' // 业务描述
}, {
  'route_uuid': 'bff2b822-cef7-4e4c-93f3-a7ba5aec32c2', // 路由唯一标识
  'trackevent_path': '/about/customerCenter', // 链接路径
  'trackevent_app': 'app.about', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_kehzhongxin', // 业务栏目-编码
  'cloumn_description': '公共部分-客户中心', // 业务栏目-描述
  'business_description': '公共部分客户中心' // 业务描述
}, {
  'route_uuid': '3dfa6170-7e43-4f1d-9281-e93f600ee650', // 路由唯一标识
  'trackevent_path': '/about/stationService', // 链接路径
  'trackevent_app': 'app.about', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_benzhanfuwu', // 业务栏目-编码
  'cloumn_description': '公共部分-本站服务', // 业务栏目-描述
  'business_description': '公共部分本站服务' // 业务描述
}, {
  'route_uuid': '2b04e62d-37a9-4a36-8928-a1759f2b02dc', // 路由唯一标识
  'trackevent_path': '/about/websiteMap', // 链接路径
  'trackevent_app': 'app.about', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_wangzhanfuwu', // 业务栏目-编码
  'cloumn_description': '公共部分-网站地图', // 业务栏目-描述
  'business_description': '公共部分网站地图' // 业务描述
}, {
  'route_uuid': '59ee005a-55f6-476f-9a66-bdf15e9f8cf4', // 路由唯一标识
  'trackevent_path': '/activitys', // 链接路径
  'trackevent_app': 'app.activitys', // 模块名
  'module_code': 'activitys', // 业务模块编码
  'module_description': '活动', // 业务模块描述
  'cloumn_code': 'activitys_list', // 业务栏目-编码
  'cloumn_description': '活动-平台活动列表', // 业务栏目-描述
  'business_description': '活动平台活动列表' // 业务描述
}, {
  'route_uuid': '814fc097-cbdb-498b-a9ff-3e01439a9b13', // 路由唯一标识
  'trackevent_path': '/industryAlliance/expo', // 链接路径
  'trackevent_app': 'app.activitys', // 模块名
  'module_code': 'activitys', // 业务模块编码
  'module_description': '活动', // 业务模块描述
  'cloumn_code': 'activitys_comprehensive_energy_cloud_expo', // 业务栏目-编码
  'cloumn_description': '活动-综能云博会', // 业务栏目-描述
  'business_description': '活动综能云博会' // 业务描述
}, {
  'route_uuid': '427f4456-027f-4fcd-a0a5-8f816fbb9e44', // 路由唯一标识
  'trackevent_path': '/industryAlliance/expo/investment', // 链接路径
  'trackevent_app': 'app.activitys', // 模块名
  'module_code': 'activitys', // 业务模块编码
  'module_description': '活动', // 业务模块描述
  'cloumn_code': 'activitys_sign_comprehensive_energy_cloud_expo', // 业务栏目-编码
  'cloumn_description': '活动-报名综能云博会', // 业务栏目-描述
  'business_description': '活动报名综能云博会' // 业务描述
}, {
  'route_uuid': '9284a22a-08e4-41d8-89bb-29427b66e612', // 路由唯一标识
  'trackevent_path': '/industryAlliance/expo/application', // 链接路径
  'trackevent_app': 'app.activitys', // 模块名
  'module_code': 'activitys', // 业务模块编码
  'module_description': '活动', // 业务模块描述
  'cloumn_code': 'activitys_sign_comprehensive_energy_cloud_application', // 业务栏目-编码
  'cloumn_description': '活动-云博会参展商申请表', // 业务栏目-描述
  'business_description': '活动云博会参展商申请表' // 业务描述
}, {
  'route_uuid': '25be0f75-82bb-46e5-9924-2f8d8138c6dd', // 路由唯一标识
  'trackevent_path': '/activitys/activitiesDetails', // 链接路径
  'trackevent_app': 'app.activitys', // 模块名
  'module_code': 'activitys', // 业务模块编码
  'module_description': '活动', // 业务模块描述
  'cloumn_code': 'activity_body_list', // 业务栏目-编码
  'cloumn_description': '活动-活动正文列表', // 业务栏目-描述
  'business_description': '活动活动正文列表' // 业务描述
}, {
  'route_uuid': 'c9e5fec1-3bed-4d23-9eb6-9fa083fe3572', // 路由唯一标识
  'trackevent_path': '/activitys/detail', // 链接路径
  'trackevent_app': 'app.activitys', // 模块名
  'module_code': 'activitys', // 业务模块编码
  'module_description': '活动', // 业务模块描述
  'cloumn_code': 'activity_text', // 业务栏目-编码
  'cloumn_description': '活动-活动正文', // 业务栏目-描述
  'business_description': '活动活动正文' // 业务描述
}, {
  'route_uuid': '4b25d4de-b853-4d98-81c1-4591a08edaa8', // 路由唯一标识
  'trackevent_path': '/activitys/news/detail', // 链接路径
  'trackevent_app': 'app.activitys', // 模块名
  'module_code': 'activitys', // 业务模块编码
  'module_description': '活动', // 业务模块描述
  'cloumn_code': 'event_news', // 业务栏目-编码
  'cloumn_description': '活动-活动新闻', // 业务栏目-描述
  'business_description': '活动活动新闻' // 业务描述
}, {
  'route_uuid': '4d031850-e116-4f8d-ad8b-866c9e021047', // 路由唯一标识
  'trackevent_path': '/carbontrading', // 链接路径
  'trackevent_app': 'app.carbontrading', // 模块名
  'module_code': 'carbontrade', // 业务模块编码
  'module_description': '碳交易', // 业务模块描述
  'cloumn_code': 'carbon trade_', // 业务栏目-编码
  'cloumn_description': '碳交易-碳交易介绍页', // 业务栏目-描述
  'business_description': '碳交易碳交易介绍页' // 业务描述
}, {
  'route_uuid': '5325dc14-7dc0-4c0a-b50a-12b3821d3d53', // 路由唯一标识
  'trackevent_path': '/carbontrading/detailPages', // 链接路径
  'trackevent_app': 'app.carbontrading', // 模块名
  'module_code': 'carbontrade', // 业务模块编码
  'module_description': '碳交易', // 业务模块描述
  'cloumn_code': 'carbon trade_detail', // 业务栏目-编码
  'cloumn_description': '碳交易-碳交易计算页', // 业务栏目-描述
  'business_description': '碳交易碳交易计算页' // 业务描述
}, {
  'route_uuid': '8d3d227c-8ef6-43b7-b1e2-fa9517031cc2', // 路由唯一标识
  'trackevent_path': '/energyAcademy/contribute/college', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_contribution', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院投稿', // 业务栏目-描述
  'business_description': '能源学院能源学院投稿' // 业务描述
}, {
  'route_uuid': '0867dded-f1bb-487a-a72d-3016bb744e56', // 路由唯一标识
  'trackevent_path': '/energyAcademy/coursedetails/videoplaying', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_curriculumkecheng', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院课程', // 业务栏目-描述
  'business_description': '能源学院能源学院课程' // 业务描述
}, {
  'route_uuid': 'ad6aa746-dc90-401b-82cc-b737a0fa89af', // 路由唯一标识
  'trackevent_path': '/energyAcademy/shotdetails', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_biglecturer', // 业务栏目-编码
  'cloumn_description': '能源学院-大咖讲师详情页', // 业务栏目-描述
  'business_description': '能源学院大咖讲师详情页' // 业务描述
}, {
  'route_uuid': 'ace3adb3-bcf5-4ebe-b11c-e2ab2a8a1636', // 路由唯一标识
  'trackevent_path': '/energyAcademy/higherlecturer/apply', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_application', // 业务栏目-编码
  'cloumn_description': '能源学院-大咖申请', // 业务栏目-描述
  'business_description': '能源学院大咖申请' // 业务描述
}, {
  'route_uuid': '07c46a91-6160-4bb8-a56f-56a1ccf742b8', // 路由唯一标识
  'trackevent_path': '/energyAcademy/coursedetails', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_detailcurriculum', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院课程详情', // 业务栏目-描述
  'business_description': '能源学院能源学院课程详情' // 业务描述
},
{
  'route_uuid': '2a8cdb0d-b12f-49d5-b5c5-10eff74d8859', // 路由唯一标识
  'trackevent_path': '/energyAcademy/collegedetails', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_article_course_text', // 业务栏目-编码
  'cloumn_description': '能源学院-文章课程正文', // 业务栏目-描述
  'business_description': '能源学院文章课程正文' // 业务描述
}, {
  'route_uuid': '57580783-81b9-4b42-afc9-349b9fe01320', // 路由唯一标识
  'trackevent_path': '/energyAcademy/Informationdetails', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_detaildata', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院资料详情', // 业务栏目-描述
  'business_description': '能源学院能源学院资料详情' // 业务描述
}, {
  'route_uuid': '99830ed8-67ac-4bce-85f4-bc2be2560a0b', // 路由唯一标识
  'trackevent_path': '/energyAcademy/park', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_staticone', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院静态页1', // 业务栏目-描述
  'business_description': '能源学院能源学院静态页1' // 业务描述
}, {
  'route_uuid': '907eecea-c58e-45ce-b422-d9692ddb45e3', // 路由唯一标识
  'trackevent_path': '/energyAcademy/project', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_statictwo', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院静态页2', // 业务栏目-描述
  'business_description': '能源学院能源学院静态页2' // 业务描述
}, {
  'route_uuid': '93f50f71-a191-4470-a918-faf9018d5f09', // 路由唯一标识
  'trackevent_path': '/energyAcademy/regression', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_livebroadcast_broadcast', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院直播回看页', // 业务栏目-描述
  'business_description': '能源学院能源学院直播回看页' // 业务描述
}, {
  'route_uuid': '109ce95d-b613-48b0-991a-05ff02a4cc56', // 路由唯一标识
  'trackevent_path': '/energyAcademy/seriesdetail/classlearn', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_curriculum', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院推荐课程', // 业务栏目-描述
  'business_description': '能源学院能源学院推荐课程' // 业务描述
}, {
  'route_uuid': '514daa42-afdf-4c6e-a272-279b5eb1ae63', // 路由唯一标识
  'trackevent_path': '/energyAcademy/seriesdetail/series', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'Sschool.series_particulars_detail', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院系列详情', // 业务栏目-描述
  'business_description': '能源学院能源学院系列详情' // 业务描述
}, {
  'route_uuid': '7f7baf66-2c8b-4d5c-8b72-a70a4aa0f97c', // 路由唯一标识
  'trackevent_path': '/energyAcademy/seriesdetail', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'Sschool.series_particulars_list', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院系列列表', // 业务栏目-描述
  'business_description': '能源学院能源学院系列列表' // 业务描述
}, {
  'route_uuid': 'e836b7d7-7993-43be-bf1e-c282de93c177', // 路由唯一标识
  'trackevent_path': '/energyAcademy/seriesdetail/index', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'Sschool.series_particulars', // 业务栏目-编码
  'cloumn_description': '能源学院-系列细节', // 业务栏目-描述
  'business_description': '能源学院系列细节' // 业务描述
}, {
  'route_uuid': '5ee863bf-0e23-4294-9140-6c1e87b2bb64', // 路由唯一标识
  'trackevent_path': '/energyAcademy/sign/getstart', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_detail_novice', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院新手入门', // 业务栏目-描述
  'business_description': '能源学院能源学院新手入门' // 业务描述
}, {
  'route_uuid': '9f991055-6da6-418d-8eb3-5fb700cd6550', // 路由唯一标识
  'trackevent_path': '/energyAcademy/sign', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_detail_autograph', // 业务栏目-编码
  'cloumn_description': '能源学院-标记签名页', // 业务栏目-描述
  'business_description': '能源学院标记签名页' // 业务描述
}, {
  'route_uuid': 'ef365b36-3068-4802-a05a-6505ea95aa9a', // 路由唯一标识
  'trackevent_path': '/energyAcademy/smart', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_static', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院静态页', // 业务栏目-描述
  'business_description': '能源学院能源学院静态页' // 业务描述
}, {
  'route_uuid': '608e6540-25a8-4280-83ad-9f6064b56a2c', // 路由唯一标识
  'trackevent_path': '/energyAcademy/videoplaying', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_detailplay', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院课程-播放', // 业务栏目-描述
  'business_description': '能源学院能源学院课程播放' // 业务描述
}, {
  'route_uuid': 'dc347db0-c1ec-44d2-8be6-8b1658fda5d3', // 路由唯一标识
  'trackevent_path': '/energyAcademy/weblives', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_livebroadcast', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院直播', // 业务栏目-描述
  'business_description': '能源学院能源学院直播' // 业务描述
}, {
  'route_uuid': '1a8974ab-dce6-4f42-9a0e-05224b7ec4d3', // 路由唯一标识
  'trackevent_path': '/energyAcademy/carbon', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_carbon', // 业务栏目-编码
  'cloumn_description': '能源学院-专题页-碳达峰', // 业务栏目-描述
  'business_description': '能源学院碳达峰专题页' // 业务描述
},
{
  'route_uuid': '60efc65c-8226-49c6-87a6-b51ec051a1cf', // 路由唯一标识
  'trackevent_path': '/energyAcademy/digital', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_digital', // 业务栏目-编码
  'cloumn_description': '能源学院-专题页-数字中国', // 业务栏目-描述
  'business_description': '能源学院数字中国专题页' // 业务描述
}, {
  'route_uuid': '52cda56f-8240-489c-962d-133363093f42', // 路由唯一标识
  'trackevent_path': '/energyAcademy', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_home', // 业务栏目-编码
  'cloumn_description': '能源学院', // 业务栏目-描述
  'business_description': '能源学院' // 业务描述
}, {
  'route_uuid': 'd91f280c-155e-4bac-a9bb-2e7474b47d43', // 路由唯一标识
  'trackevent_path': '/energyAcademy/indexNew', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_home_notice', // 业务栏目-编码
  'cloumn_description': '能源学院-能源学院预告', // 业务栏目-描述
  'business_description': '能源学院能源学院预告' // 业务描述
}, {
  'route_uuid': '290d0f6b-52b9-4bc0-8ff3-4b340d050d02', // 路由唯一标识
  'trackevent_path': '/energyAcademy/liveEs', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_home_notice_live', // 业务栏目-编码
  'cloumn_description': '能源学院-观看直播页', // 业务栏目-描述
  'business_description': '能源学院观看直播页' // 业务描述
}, {
  'route_uuid': '663dd45e-4f3a-4215-9ef4-3f1af01cf09e', // 路由唯一标识
  'trackevent_path': '/energyDataService/energyGooddetail', // 链接路径
  'trackevent_app': 'app.energyDataService', // 模块名
  'module_code': 'energyDataService', // 业务模块编码
  'module_description': '能源数据', // 业务模块描述
  'cloumn_code': 'energydata_detail', // 业务栏目-编码
  'cloumn_description': '能源数据-能源数据详情', // 业务栏目-描述
  'business_description': '能源数据能源数据详情' // 业务描述
}, {
  'route_uuid': '96a029f7-ae97-4a5c-8a76-65236eada564', // 路由唯一标识
  'trackevent_path': '/energyDataService/energyListPage', // 链接路径
  'trackevent_app': 'app.energyDataService', // 模块名
  'module_code': 'energyDataService', // 业务模块编码
  'module_description': '能源数据', // 业务模块描述
  'cloumn_code': 'energydata_report_list', // 业务栏目-编码
  'cloumn_description': '能源数据-报告列表', // 业务栏目-描述
  'business_description': '能源数据报告列表' // 业务描述
}, {
  'route_uuid': 'a9910253-d6a0-4177-a621-72f76a1fec78', // 路由唯一标识
  'trackevent_path': '/energyDataService/energySearchPage', // 链接路径
  'trackevent_app': 'app.energyDataService', // 模块名
  'module_code': 'energyDataService', // 业务模块编码
  'module_description': '能源数据', // 业务模块描述
  'cloumn_code': 'energydata_list', // 业务栏目-编码
  'cloumn_description': '能源数据-能源数据列表', // 业务栏目-描述
  'business_description': '能源数据能源数据列表' // 业务描述
}, {
  'route_uuid': 'a5903d77-b0f0-4a5b-85d7-abc5c928da78', // 路由唯一标识
  'trackevent_path': '/energyDataService/energySoldOut', // 链接路径
  'trackevent_app': 'app.energyDataService', // 模块名
  'module_code': 'energyDataService', // 业务模块编码
  'module_description': '能源数据', // 业务模块描述
  'cloumn_code': 'energydata_shelf', // 业务栏目-编码
  'cloumn_description': '能源数据-报告下架提示', // 业务栏目-描述
  'business_description': '能源数据报告下架提示' // 业务描述
}, {
  'route_uuid': '5392ca03-e99c-4d99-aa90-d065091e3f03', // 路由唯一标识
  'trackevent_path': '/energyDataService/reportCustomization', // 链接路径
  'trackevent_app': 'app.energyDataService', // 模块名
  'module_code': 'energyDataService', // 业务模块编码
  'module_description': '能源数据', // 业务模块描述
  'cloumn_code': 'energydata_report', // 业务栏目-编码
  'cloumn_description': '能源数据-能源数据定制报告', // 业务栏目-描述
  'business_description': '能源数据能源数据定制报告' // 业务描述
}, {
  'route_uuid': '1b8b7bfc-238e-4d4c-91d1-8d549f7c641f', // 路由唯一标识
  'trackevent_path': '/energyDataService', // 链接路径
  'trackevent_app': 'app.energyDataService', // 模块名
  'module_code': 'energyDataService', // 业务模块编码
  'module_description': '能源数据', // 业务模块描述
  'cloumn_code': 'energydata_top', // 业务栏目-编码
  'cloumn_description': '能源数据-首页', // 业务栏目-描述
  'business_description': '能源数据首页' // 业务描述
}, {
  'route_uuid': '55d16cc9-7eb0-43f5-bde4-7a02d6ac44f0', // 路由唯一标识
  'trackevent_path': '/energyAcademy/wiki-pdf', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_wiki_pdf', // 业务栏目-编码
  'cloumn_description': '能源学院-课程资料pdf预览', // 业务栏目-描述
  'business_description': '能源学院课程资料预览' // 业务描述
}, {
  'route_uuid': '040ec0e5-195f-4a05-a42e-73c4ba3133d5', // 路由唯一标识
  'trackevent_path': '/energyAcademy/college-wiki', // 链接路径
  'trackevent_app': 'app.energyAcademy', // 模块名
  'module_code': 'energyAcademy', // 业务模块编码
  'module_description': '能源学院', // 业务模块描述
  'cloumn_code': 'school_college_wiki', // 业务栏目-编码
  'cloumn_description': '能源学院-能源百科', // 业务栏目-描述
  'business_description': '能源学院课能源百科' // 业务描述
}, {
  'route_uuid': '6264e95b-bb59-42ad-b00b-5e83153b2650', // 路由唯一标识
  'trackevent_path': '/expo', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_home', // 业务栏目-编码
  'cloumn_description': '云博会-首页', // 业务栏目-描述
  'business_description': '云博会首页' // 业务描述
}, {
  'route_uuid': 'd1aeb69a-40cb-4642-80da-11f435714a74', // 路由唯一标识
  'trackevent_path': '/expo/about', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_home_detail', // 业务栏目-编码
  'cloumn_description': '云博会-大会介绍', // 业务栏目-描述
  'business_description': '云博会大会介绍' // 业务描述
}, {
  'route_uuid': 'b1f39240-392f-42a2-ba9a-c7fd5543d765', // 路由唯一标识
  'trackevent_path': '/expo/enterprise/energyStyle', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_room_boothname', // 业务栏目-编码
  'cloumn_description': '云博会-展台名称', // 业务栏目-描述
  'business_description': '云博会展台名称' // 业务描述
}, {
  'route_uuid': 'dba4d22e-5db3-49dc-b574-a5916b46b49c', // 路由唯一标识
  'trackevent_path': '/expo/enterprise', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_room_list_communicate', // 业务栏目-编码
  'cloumn_description': '云博会-展台名称沟通', // 业务栏目-描述
  'business_description': '云博会展台名称沟通' // 业务描述
}, {
  'route_uuid': 'd47d17af-9ccf-43e0-a48e-68467ee4cc2b', // 路由唯一标识
  'trackevent_path': '/expo/enterprise/industryStyle', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_service_list_introduce', // 业务栏目-编码
  'cloumn_description': '云博会-企业介绍', // 业务栏目-描述
  'business_description': '云博会企业介绍' // 业务描述
}, {
  'route_uuid': 'ee26ed71-4912-4d16-afc9-9e7719c9761c', // 路由唯一标识
  'trackevent_path': '/expo/enterprise/technologyStyle', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_service_list_video', // 业务栏目-编码
  'cloumn_description': '云博会-企业介绍视频', // 业务栏目-描述
  'business_description': '云博会企业介绍视频' // 业务描述
}, {
  'route_uuid': '58a9641b-2980-4b3b-88f7-92d7b397ac00', // 路由唯一标识
  'trackevent_path': '/expo/enterprise/traditionalStyle', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_room_detail', // 业务栏目-编码
  'cloumn_description': '云博会-展厅详情', // 业务栏目-描述
  'business_description': '云博会展厅详情' // 业务描述
}, {
  'route_uuid': '96ce5dc9-401d-4a39-8a64-e90d5df16d83', // 路由唯一标识
  'trackevent_path': '/expo/exhibition/alliance', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_room_return', // 业务栏目-编码
  'cloumn_description': '云博会-返回', // 业务栏目-描述
  'business_description': '云博会返回' // 业务描述
}, {
  'route_uuid': 'e9ddaf18-43b4-4809-a787-abf8c7c07bdc', // 路由唯一标识
  'trackevent_path': '/expo/exhibition/secondary', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_room_exhibition', // 业务栏目-编码
  'cloumn_description': '云博会-展厅列表', // 业务栏目-描述
  'business_description': '云博会展厅列表' // 业务描述
}, {
  'route_uuid': '897dbb3f-4d78-4886-8c00-6491f02113f1', // 路由唯一标识
  'trackevent_path': '/expo/exhibition/topic', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_service_list', // 业务栏目-编码
  'cloumn_description': '云博会-企业列表', // 业务栏目-描述
  'business_description': '云博会企业列表' // 业务描述
}, {
  'route_uuid': 'a526ca69-b703-40e8-9c5d-f3d55d22ee40', // 路由唯一标识
  'trackevent_path': '/expo/exhibition', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_exh_list', // 业务栏目-编码
  'cloumn_description': '云博会-云展馆', // 业务栏目-描述
  'business_description': '云博会云展馆' // 业务描述
}, {
  'route_uuid': 'e02a4c03-fe73-4a71-be75-e1a4c6dfafca', // 路由唯一标识
  'trackevent_path': '/expo/live/topic', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_exh_list_playback', // 业务栏目-编码
  'cloumn_description': '云博会-直播回放', // 业务栏目-描述
  'business_description': '云博会直播回放' // 业务描述
}, {
  'route_uuid': '06d764a6-4d3e-4fef-9c3c-023538ad07d8', // 路由唯一标识
  'trackevent_path': '/expo/live', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_live_list', // 业务栏目-编码
  'cloumn_description': '云博会-云视界', // 业务栏目-描述
  'business_description': '云博会云视界' // 业务描述
}, {
  'route_uuid': 'cf947a61-48fd-4c1d-98a3-31f55fd26919', // 路由唯一标识
  'trackevent_path': '/expo/room/home', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_room_list', // 业务栏目-编码
  'cloumn_description': '云博会-云展厅', // 业务栏目-描述
  'business_description': '云博会云展厅' // 业务描述
}, {
  'route_uuid': '79bc2d59-3222-4a56-9f64-fe09add86ba5', // 路由唯一标识
  'trackevent_path': '/expo/search', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_room_list_search', // 业务栏目-编码
  'cloumn_description': '云博会-云展厅详情搜索', // 业务栏目-描述
  'business_description': '云博会云展厅详情搜索' // 业务描述
}, {
  'route_uuid': 'f8900d91-423d-407f-ad14-6d44ea541786', // 路由唯一标识
  'trackevent_path': '/expo/room/picture', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_room_picture', // 业务栏目-编码
  'cloumn_description': '云博会-企业风采', // 业务栏目-描述
  'business_description': '云博会企业风采' // 业务描述
}, {
  'route_uuid': '55f3526a-9a3d-416e-a098-751a0d9655ee', // 路由唯一标识
  'trackevent_path': '/expo/room/service', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_room_service', // 业务栏目-编码
  'cloumn_description': '云博会-企业能力', // 业务栏目-描述
  'business_description': '云博会企业能力' // 业务描述
}, {
  'route_uuid': '61d3a69a-1c56-4cc5-9423-15dfb6864f23', // 路由唯一标识
  'trackevent_path': '/expo/room', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_room_service_details', // 业务栏目-编码
  'cloumn_description': '云博会-云展厅的详情页', // 业务栏目-描述
  'business_description': '云博会云展厅的详情页' // 业务描述
}, {
  'route_uuid': 'a4aa5a20-7a5d-4302-aa84-89ab0ef4db6c', // 路由唯一标识
  'trackevent_path': '/expo/service', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_all', // 业务栏目-编码
  'cloumn_description': '云博会-云博会全部', // 业务栏目-描述
  'business_description': '云博会云博会全部' // 业务描述
}, {
  'route_uuid': '5ed844d1-d08d-4ff9-922b-393f4451ddba', // 路由唯一标识
  'trackevent_path': '/expo/test', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_resources', // 业务栏目-编码
  'cloumn_description': '云博会-生产资源', // 业务栏目-描述
  'business_description': '云博会生产资源' // 业务描述
}, {
  'route_uuid': '5a8daca1-fe30-40ee-9114-4e0f0bd64cd5', // 路由唯一标识
  'trackevent_path': '/expo/top', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_home_top', // 业务栏目-编码
  'cloumn_description': '云博会-云博会排行榜', // 业务栏目-描述
  'business_description': '云博会云博会排行榜' // 业务描述
}, {
  'route_uuid': 'd50fafd7-5782-47fb-8af9-9361212a0c3f', // 路由唯一标识
  'trackevent_path': '/expo/', // 链接路径
  'trackevent_app': 'app.expo', // 模块名
  'module_code': 'expo', // 业务模块编码
  'module_description': '云博会', // 业务模块描述
  'cloumn_code': 'expo_homes', // 业务栏目-编码
  'cloumn_description': '云博会', // 业务栏目-描述
  'business_description': '云博会首页页面' // 业务描述
}, {
  'route_uuid': 'ca6e9f7f-0cee-495d-89cd-0878b8d4f0ee', // 路由唯一标识
  'trackevent_path': '/help', // 链接路径
  'trackevent_app': 'app.help', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_help', // 业务栏目-编码
  'cloumn_description': '公共部分-帮助中心', // 业务栏目-描述
  'business_description': '公共部分帮助中心' // 业务描述
}, {
  'route_uuid': 'c5c7ded6-280a-4308-af3a-b2caf9578342', // 路由唯一标识
  'trackevent_path': '/help/help-detail', // 链接路径
  'trackevent_app': 'app.help', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_help_center_text', // 业务栏目-编码
  'cloumn_description': '公共部分-帮助中心-帮助中心正文', // 业务栏目-描述
  'business_description': '公共部分帮助中心帮助中心正文' // 业务描述
}, {
  'route_uuid': '701485ab-75a3-404b-bf3b-990ba9ff9d7e', // 路由唯一标识
  'trackevent_path': '/help/help-list', // 链接路径
  'trackevent_app': 'app.help', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_help_list', // 业务栏目-编码
  'cloumn_description': '公共部分-帮助中心-帮助中心列表', // 业务栏目-描述
  'business_description': '公共部分帮助中心帮助中心列表' // 业务描述
}, {
  'route_uuid': '7f29c0bc-5786-486a-97b2-220a35980c8e', // 路由唯一标识
  'trackevent_path': '/help/indexv1', // 链接路径
  'trackevent_app': 'app.help', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_help_detail-old', // 业务栏目-编码
  'cloumn_description': '公共部分-帮助中心-老帮助中心', // 业务栏目-描述
  'business_description': '公共部分帮助中心老帮助中心' // 业务描述
}, {
  'route_uuid': '6f6015aa-9c40-4787-87b9-728fd68df224', // 路由唯一标识
  'trackevent_path': '/', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'home', // 业务模块编码
  'module_description': '首页', // 业务模块描述
  'cloumn_code': 'home', // 业务栏目-编码
  'cloumn_description': '首页', // 业务栏目-描述
  'business_description': '首页' // 业务描述
}, {
  'route_uuid': '269793a1-13fd-431c-8c76-fa724d634112', // 路由唯一标识
  'trackevent_path': '/case/details', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'home', // 业务模块编码
  'module_description': '典型案例', // 业务模块描述
  'cloumn_code': 'home_detail', // 业务栏目-编码
  'cloumn_description': '典型案例-首页案例库-案例详情', // 业务栏目-描述
  'business_description': '典型案例首页案例库案例详情' // 业务描述
}, {
  'route_uuid': '102c96f6-16f6-4c09-a6ce-b8519010208f', // 路由唯一标识
  'trackevent_path': '/case', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'home', // 业务模块编码
  'module_description': '典型案例', // 业务模块描述
  'cloumn_code': 'home_list', // 业务栏目-编码
  'cloumn_description': '典型案例-首页案例库', // 业务栏目-描述
  'business_description': '典型案例首页案例库' // 业务描述
}, {
  'route_uuid': '115df07a-2c06-41ff-b78c-121fb417b57e', // 路由唯一标识
  'trackevent_path': '/demandResponse', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'home', // 业务模块编码
  'module_description': '首页', // 业务模块描述
  'cloumn_code': 'home_response', // 业务栏目-编码
  'cloumn_description': '首页-需求响应', // 业务栏目-描述
  'business_description': '首页需求响应' // 业务描述
}, {
  'route_uuid': '4e5a6a65-cacf-4614-9f17-5e41abad6008', // 路由唯一标识
  'trackevent_path': '/mobileTerminalDownload', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'home', // 业务模块编码
  'module_description': '首页', // 业务模块描述
  'cloumn_code': 'home_QRcode', // 业务栏目-编码
  'cloumn_description': '首页-手机二维码', // 业务栏目-描述
  'business_description': '首页手机二维码' // 业务描述
}, {
  'route_uuid': '95c33079-ab9b-4953-b1bc-54e7f350837a', // 路由唯一标识
  'trackevent_path': '/paidInformation', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'home', // 业务模块编码
  'module_description': '首页', // 业务模块描述
  'cloumn_code': 'home_pay', // 业务栏目-编码
  'cloumn_description': '首页-付费资讯', // 业务栏目-描述
  'business_description': '首页付费资讯' // 业务描述
}, {
  'route_uuid': 'e248ac43-7bbe-4335-af51-2b72832ba372', // 路由唯一标识
  'trackevent_path': '/paidInformation/payment', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'home', // 业务模块编码
  'module_description': '首页', // 业务模块描述
  'cloumn_code': 'home_payment', // 业务栏目-编码
  'cloumn_description': '首页-付费资讯支付', // 业务栏目-描述
  'business_description': '首页付费资讯支付' // 业务描述
}, {
  'route_uuid': '39dcc2b5-7aa1-4e5a-a701-93aadbe44e2f', // 路由唯一标识
  'trackevent_path': '/subscribe', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'home', // 业务模块编码
  'module_description': '首页', // 业务模块描述
  'cloumn_code': 'home_rss', // 业务栏目-编码
  'cloumn_description': '首页-RSS订阅中心', // 业务栏目-描述
  'business_description': '首页RSS订阅中心' // 业务描述
}, {
  'route_uuid': '4aa0d798-79ac-493d-b12b-8cc7c751fa5c', // 路由唯一标识
  'trackevent_path': '/zwh', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'home', // 业务模块编码
  'module_description': '首页', // 业务模块描述
  'cloumn_code': 'home_zwh', // 业务栏目-编码
  'cloumn_description': '首页-专委会', // 业务栏目-描述
  'business_description': '首页专委会' // 业务描述
}, {
  'route_uuid': '56375e8b-8e01-481f-af1f-ece0dee6727c', // 路由唯一标识
  'trackevent_path': '/industryAlliance/expo', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_introduce', // 业务栏目-编码
  'cloumn_description': '产业联盟-云博会介绍', // 业务栏目-描述
  'business_description': '产业联盟云博会介绍' // 业务描述
}, {
  'route_uuid': '831942c5-b37a-4b60-82e2-b99c67303155', // 路由唯一标识
  'trackevent_path': '/industryAlliance/indexv1', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_industry_union', // 业务栏目-编码
  'cloumn_description': '产业联盟-发展联盟', // 业务栏目-描述
  'business_description': '产业联盟发展联盟' // 业务描述
}, {
  'route_uuid': 'a53b1524-fe31-4dac-b82a-595226183fdd', // 路由唯一标识
  'trackevent_path': '/industryAlliance/indexv1#introduce', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_industry', // 业务栏目-编码
  'cloumn_description': '产业联盟-联盟介绍', // 业务栏目-描述
  'business_description': '产业联盟联盟介绍' // 业务描述
}, {
  'route_uuid': '6a46b5fe-7e56-410e-8fd2-41253bf4aae2', // 路由唯一标识
  'trackevent_path': '/industryAlliance/indexv1#dynamic', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_Alliance_introduction', // 业务栏目-编码
  'cloumn_description': '产业联盟-联盟动态', // 业务栏目-描述
  'business_description': '产业联盟联盟动态' // 业务描述
}, {
  'route_uuid': 'c49dca4d-4b1a-4c42-b701-962e2b86aa3f', // 路由唯一标识
  'trackevent_path': '/industryAlliance/indexv1#member', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_Member_units', // 业务栏目-编码
  'cloumn_description': '产业联盟-成员单位', // 业务栏目-描述
  'business_description': '产业联盟成员单位' // 业务描述
}, {
  'route_uuid': 'bbcd19bc-0944-49ba-b79c-ab72e0390b22', // 路由唯一标识
  'trackevent_path': '/industryAlliance/indexv1#activity', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_Alliance_activities', // 业务栏目-编码
  'cloumn_description': '产业联盟-联盟活动', // 业务栏目-描述
  'business_description': '产业联盟联盟活动' // 业务描述
}, {
  'route_uuid': '3358455c-d736-419c-8419-83dcf01af54e', // 路由唯一标识
  'trackevent_path': '/industryAlliance/indexv1#information', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_Industry_information', // 业务栏目-编码
  'cloumn_description': '产业联盟-行业信息列表', // 业务栏目-描述
  'business_description': '产业联盟行业信息列表' // 业务描述
}, {
  'route_uuid': '669b2e13-129b-4828-b5f6-986d64d27175', // 路由唯一标识
  'trackevent_path': '/industryAlliance/dynamictext', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_dynamic', // 业务栏目-编码
  'cloumn_description': '产业联盟-行业信息详情', // 业务栏目-描述
  'business_description': '产业联盟行业信息详情' // 业务描述
}, {
  'route_uuid': '3aee98c9-c7a2-4186-81e5-4a96b24f793a', // 路由唯一标识
  'trackevent_path': '/industryAlliance', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_home', // 业务栏目-编码
  'cloumn_description': '产业联盟-首页', // 业务栏目-描述
  'business_description': '产业联盟首页' // 业务描述
}, {
  'route_uuid': '610d0d09-4f17-44d5-9283-2e6720291762', // 路由唯一标识
  'trackevent_path': '/industryAlliance/activity/content', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_allianceActivitiesactivitytext', // 业务栏目-编码
  'cloumn_description': '产业联盟-联盟活动正文页', // 业务栏目-描述
  'business_description': '产业联盟联盟活动正文页' // 业务描述
}, {
  'route_uuid': '7b7a2576-dc7c-4ba4-9c06-a217e3a22915', // 路由唯一标识
  'trackevent_path': '/industryAlliance/activity/history/allianceActivitiesDetails', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'activity_activitiesDetails', // 业务栏目-编码
  'cloumn_description': '产业联盟-联盟活动主题', // 业务栏目-描述
  'business_description': '产业联盟联盟活动主题' // 业务描述
}, {
  'route_uuid': '5dcc0315-d436-40c6-a6e1-8c1c008863c2', // 路由唯一标识
  'trackevent_path': '/industryAlliance/activity/history', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_allianceActivitiesDetails', // 业务栏目-编码
  'cloumn_description': '产业联盟-联盟活动正文', // 业务栏目-描述
  'business_description': '产业联盟联盟活动正文' // 业务描述
}, {
  'route_uuid': 'e8c8e001-9eb4-45f7-98c7-d7d58ba86814', // 路由唯一标识
  'trackevent_path': '/industryAlliance/expo/application', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_dynamictext_apply', // 业务栏目-编码
  'cloumn_description': '产业联盟-申请表', // 业务栏目-描述
  'business_description': '产业联盟申请表' // 业务描述
}, {
  'route_uuid': '3591da2a-21bd-4caa-8016-7022b7e36f0f', // 路由唯一标识
  'trackevent_path': '/industryAlliance/expo/investment', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_sign_up', // 业务栏目-编码
  'cloumn_description': '产业联盟-云博会报名', // 业务栏目-描述
  'business_description': '产业联盟云博会报名' // 业务描述
}, {
  'route_uuid': '0eb38865-6c5c-45f1-bcb8-3051dbbd87e8', // 路由唯一标识
  'trackevent_path': '/industryAlliance/indexsearch', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_search', // 业务栏目-编码
  'cloumn_description': '产业联盟-搜索', // 业务栏目-描述
  'business_description': '产业联盟搜索' // 业务描述
}, {
  'route_uuid': 'fe1f9ff0-5215-4117-aae2-b93d282c1085', // 路由唯一标识
  'trackevent_path': '/industryAlliance/industryinformationtext', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_dynamictext', // 业务栏目-编码
  'cloumn_description': ' 产业联盟-行业信息正文', // 业务栏目-描述
  'business_description': '产业联盟行业信息正文' // 业务描述
}, {
  'route_uuid': 'adbda0a2-5999-49f6-ab96-e4a0e9a45554', // 路由唯一标识
  'trackevent_path': '/industryAlliance/standardspecificationtext', // 链接路径
  'trackevent_app': 'app.industryAlliance', // 模块名
  'module_code': 'industryAlliance', // 业务模块编码
  'module_description': '产业联盟', // 业务模块描述
  'cloumn_code': 'industryAlliance_standardspecificationtext', // 业务栏目-编码
  'cloumn_description': ' 产业联盟-标准规范正文', // 业务栏目-描述
  'business_description': '产业联盟标准规范正文' // 业务描述
}, {
  'route_uuid': 'd3022f30-0d0e-4bdd-87bb-b02a7862ba39', // 路由唯一标识
  'trackevent_path': '/information', // 链接路径
  'trackevent_app': 'app.information', // 模块名
  'module_code': 'news', // 业务模块编码
  'module_description': '能源资讯', // 业务模块描述
  'cloumn_code': 'news_home', // 业务栏目-编码
  'cloumn_description': '能源资讯-首页', // 业务栏目-描述
  'business_description': '能源资讯首页' // 业务描述
}, {
  'route_uuid': 'a70f5137-4f53-4250-b622-79f200ab4a3f', // 路由唯一标识
  'trackevent_path': '/information/contribute', // 链接路径
  'trackevent_app': 'app.information', // 模块名
  'module_code': 'news', // 业务模块编码
  'module_description': '能源资讯', // 业务模块描述
  'cloumn_code': 'news_Contribution', // 业务栏目-编码
  'cloumn_description': '能源资讯-投稿', // 业务栏目-描述
  'business_description': '能源资讯投稿' // 业务描述
}, {
  'route_uuid': '1551de14-ce93-451c-957f-97e20baf898c', // 路由唯一标识
  'trackevent_path': '/information/indexsearch', // 链接路径
  'trackevent_app': 'app.information', // 模块名
  'module_code': 'news', // 业务模块编码
  'module_description': '能源资讯', // 业务模块描述
  'cloumn_code': 'keyword_key_word', // 业务栏目-编码
  'cloumn_description': '能源资讯-关键词管理', // 业务栏目-描述
  'business_description': '能源资讯关键词管理' // 业务描述
}, {
  'route_uuid': 'd2fca802-5dc1-4df5-9d85-9ec6055572d5', // 路由唯一标识
  'trackevent_path': '/information/newList', // 链接路径
  'trackevent_app': 'app.information', // 模块名
  'module_code': 'news', // 业务模块编码
  'module_description': '能源资讯', // 业务模块描述
  'cloumn_code': 'keyword_classification', // 业务栏目-编码
  'cloumn_description': '能源资讯-新标签分类', // 业务栏目-描述
  'business_description': '能源资讯新标签分类' // 业务描述
}, {
  'route_uuid': 'a4612335-68b3-4a94-9adb-5bc4d8e990e2', // 路由唯一标识
  'trackevent_path': '/information/newsdetail', // 链接路径
  'trackevent_app': 'app.information', // 模块名
  'module_code': 'news', // 业务模块编码
  'module_description': '能源资讯', // 业务模块描述
  'cloumn_code': 'news_detail', // 业务栏目-编码
  'cloumn_description': '能源资讯-详情', // 业务栏目-描述
  'business_description': '能源资讯标签分类' // 业务描述
}, {
  'route_uuid': '42edf2ff-79cf-453a-9ac5-89fd31371a19', // 路由唯一标识
  'trackevent_path': '/innovation', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_home', // 业务栏目-编码
  'cloumn_description': '培育创新-首页', // 业务栏目-描述
  'business_description': '培育创新首页' // 业务描述
}, {
  'route_uuid': 'd72872ed-a22a-4fc6-9ec9-7d38bbca80c0', // 路由唯一标识
  'trackevent_path': '/innovation/achievement/detail', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_detail', // 业务栏目-编码
  'cloumn_description': '培育创新-详情', // 业务栏目-描述
  'business_description': '培育创新详情' // 业务描述
}, {
  'route_uuid': '12218c7c-2cb6-40af-8e4d-f65924882aad', // 路由唯一标识
  'trackevent_path': '/innovation/achievement/create', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_published', // 业务栏目-编码
  'cloumn_description': '培育创新-成果发布', // 业务栏目-描述
  'business_description': '培育创新成果发布' // 业务描述
}, {
  'route_uuid': 'ec09ef99-7374-4eb9-af60-6c77cd61c904', // 路由唯一标识
  'trackevent_path': '/innovation/achievement', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'achievement', // 业务栏目-编码
  'cloumn_description': '培育创新-成果概览', // 业务栏目-描述
  'business_description': '培育创新成果概览' // 业务描述
}, {
  'route_uuid': 'a05d8018-8cd6-44a8-9987-d82faed23b57', // 路由唯一标识
  'trackevent_path': '/innovation/community/expert', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_details-old1', // 业务栏目-编码
  'cloumn_description': '培育创新-创新共同体-专家介绍', // 业务栏目-描述
  'business_description': '培育创新创新共同体专家介绍' // 业务描述
}, {
  'route_uuid': '55dfe34f-1742-4812-b2f4-345d1e1ff75c', // 路由唯一标识
  'trackevent_path': '/innovation/community/expert/detail', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_detail_results', // 业务栏目-编码
  'cloumn_description': '培育创新-专家详情', // 业务栏目-描述
  'business_description': '培育创新专家详情' // 业务描述
}, {
  'route_uuid': '3a6e0e80-a49c-4fdb-9a08-bd22a6bb5a2f', // 路由唯一标识
  'trackevent_path': '/innovation/community/introduce', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_details-old2', // 业务栏目-编码
  'cloumn_description': '培育创新-成果介绍', // 业务栏目-描述
  'business_description': '培育创新成果介绍' // 业务描述
}, {
  'route_uuid': 'fbe639a4-a8c7-45da-9508-a7462143e6a1', // 路由唯一标识
  'trackevent_path': '/innovation/community/introduce/detail', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_details-oldtext', // 业务栏目-编码
  'cloumn_description': '培育创新-成果详情', // 业务栏目-描述
  'business_description': '培育创新成果详情' // 业务描述
}, {
  'route_uuid': '8270e860-5e7e-4548-85a6-4dd3bf141fe2', // 路由唯一标识
  'trackevent_path': '/innovation/community/laboratoryDetails/detail', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_Innovation_laboratory', // 业务栏目-编码
  'cloumn_description': '培育创新-创新实验室', // 业务栏目-描述
  'business_description': '培育创新创新实验室' // 业务描述
}, {
  'route_uuid': '8f47561c-c666-452e-b300-62c794d36855', // 路由唯一标识
  'trackevent_path': '/innovation/community/laboratoryDetails', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_details-old3', // 业务栏目-编码
  'cloumn_description': '培育创新-创新共同体介绍', // 业务栏目-描述
  'business_description': '培育创新创新共同体介绍' // 业务描述
}, {
  'route_uuid': '57dbc3b7-88fe-44c1-ab36-094f4b669f1b', // 路由唯一标识
  'trackevent_path': '/innovation/community', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_innovation_community', // 业务栏目-编码
  'cloumn_description': '培育创新-创新共同体', // 业务栏目-描述
  'business_description': '培育创新创新共同体' // 业务描述
}, {
  'route_uuid': '87a06421-47ed-4606-91ac-864e4fb668d2', // 路由唯一标识
  'trackevent_path': '/innovation/contribute', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_Contribution', // 业务栏目-编码
  'cloumn_description': '培育创新-我的投稿', // 业务栏目-描述
  'business_description': '培育创新我的投稿' // 业务描述
}, {
  'route_uuid': 'ad202ec2-cb4e-4837-aeac-0b252cf521e7', // 路由唯一标识
  'trackevent_path': '/innovation/dynamic/declaration', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_declaration', // 业务栏目-编码
  'cloumn_description': '培育创新-动态申报', // 业务栏目-描述
  'business_description': '培育创新动态申报' // 业务描述
}, {
  'route_uuid': '128698a2-d34a-4d85-8fa4-9ae40f826961', // 路由唯一标识
  'trackevent_path': '/innovation/dynamic/detail', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_detail_dynamic_text', // 业务栏目-编码
  'cloumn_description': '培育创新-培育动态正文', // 业务栏目-描述
  'business_description': '培育创新培育动态正文' // 业务描述
}, {
  'route_uuid': 'b04fd73e-6798-4646-9720-76692b8c7117', // 路由唯一标识
  'trackevent_path': '/innovation/dynamic/homepage', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_list', // 业务栏目-编码
  'cloumn_description': '培育创新-培育动态列表', // 业务栏目-描述
  'business_description': '培育创新培育动态列表' // 业务描述
}, {
  'route_uuid': '3b0869f8-0c89-4112-977e-03cd4e3505f9', // 路由唯一标识
  'trackevent_path': '/innovation/dynamic', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_information', // 业务栏目-编码
  'cloumn_description': '培育创新-动态资讯', // 业务栏目-描述
  'business_description': '培育创新动态资讯' // 业务描述
}, {
  'route_uuid': '5f701e52-2209-48c4-83fb-90662e17a61b', // 路由唯一标识
  'trackevent_path': '/innovation/indexsearch', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_keyword', // 业务栏目-编码
  'cloumn_description': '培育创新-关键词', // 业务栏目-描述
  'business_description': '培育创新关键词' // 业务描述
}, {
  'route_uuid': '6ef8268f-6e44-42ff-a132-9a6d92f63f69', // 路由唯一标识
  'trackevent_path': '/innovation/newsdetail', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_detail_text', // 业务栏目-编码
  'cloumn_description': '培育创新-创新正文', // 业务栏目-描述
  'business_description': '培育创新创新正文' // 业务描述
}, {
  'route_uuid': '55b34497-6584-499a-b730-b7a66c0bc043', // 路由唯一标识
  'trackevent_path': '/innovation/policy', // 链接路径
  'trackevent_app': 'app.innovation', // 模块名
  'module_code': 'innovation', // 业务模块编码
  'module_description': '培育创新', // 业务模块描述
  'cloumn_code': 'innovation_achievement_policy', // 业务栏目-编码
  'cloumn_description': '培育创新-政策', // 业务栏目-描述
  'business_description': '培育创新政策' // 业务描述
}, {
  'route_uuid': '8a74aef9-66d6-4849-9329-0e30bfc9a140', // 路由唯一标识
  'trackevent_path': '/forget', // 链接路径
  'trackevent_app': 'app.login', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_mimachongzhi', // 业务栏目-编码
  'cloumn_description': '公共部分-密码重置', // 业务栏目-描述
  'business_description': '公共部分登录密码重置' // 业务描述
}, {
  'route_uuid': '8a83d266-0830-411f-88d7-8570fbd7dc22', // 路由唯一标识
  'trackevent_path': '/login', // 链接路径
  'trackevent_app': 'app.login', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_dednglu', // 业务栏目-编码
  'cloumn_description': '公共部分-登录', // 业务栏目-描述
  'business_description': '公共部分登录' // 业务描述
}, {
  'route_uuid': '46e4c2aa-432c-4d1a-aff5-1ae0b900764e', // 路由唯一标识
  'trackevent_path': '/register', // 链接路径
  'trackevent_app': 'app.login', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_zhuce', // 业务栏目-编码
  'cloumn_description': '公共部分-注册', // 业务栏目-描述
  'business_description': '公共部分注册' // 业务描述
}, {
  'route_uuid': '3ab1c030-e614-49de-b451-c2f4cbea6828', // 路由唯一标识
  'trackevent_path': '/change-password', // 链接路径
  'trackevent_app': 'app.login', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_xiugaimima', // 业务栏目-编码
  'cloumn_description': '公共部分-修改密码', // 业务栏目-描述
  'business_description': '公共部分修改密码' // 业务描述
}, {
  'route_uuid': 'f53e6162-b7cb-46b2-b585-ce260b385533', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_home', // 业务栏目-编码
  'cloumn_description': '供需服务-首页', // 业务栏目-描述
  'business_description': '供需服务首页' // 业务描述
}, {
  'route_uuid': '686d719e-6d7c-43d4-9792-8bc5fd08f946', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/cooperation', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_cooperativepartner', // 业务栏目-编码
  'cloumn_description': '供需服务-合作伙伴', // 业务栏目-描述
  'business_description': '供需服务合作伙伴' // 业务描述
}, {
  'route_uuid': 'bbd178fc-3100-4a5c-88de-f7d5d25a73a5', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/demandlist/demanddetail/detail', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_demand_detail', // 业务栏目-编码
  'cloumn_description': '供需服务-需求详情', // 业务栏目-描述
  'business_description': '供需服务需求详情' // 业务描述
}, {
  'route_uuid': 'fb910732-82ce-408a-a3e3-08fc4157ba50', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/demandlist', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_demand_list', // 业务栏目-编码
  'cloumn_description': '供需服务-列表', // 业务栏目-描述
  'business_description': '供需服务列表' // 业务描述
}, {
  'route_uuid': 'e37b45cc-e577-4c43-9b21-55ca94fbca76', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/service/companyProfile', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_enterprise_introduction', // 业务栏目-编码
  'cloumn_description': '供需服务-企业介绍', // 业务栏目-描述
  'business_description': '供需服务企业介绍' // 业务描述
}, {
  'route_uuid': 'a08a8806-4dfd-4b63-9ad7-8b96641ee266', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/service/enterpriseDynamicDetails', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_demand_detail_text', // 业务栏目-编码
  'cloumn_description': '供需服务-企业动态正文', // 业务栏目-描述
  'business_description': '供需服务企业动态正文' // 业务描述
}, {
  'route_uuid': 'c2b0a5ef-2edb-462b-8501-144fec54e05f', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/service/enterpriseHonor', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_demand_honor', // 业务栏目-编码
  'cloumn_description': '供需服务-企业荣誉', // 业务栏目-描述
  'business_description': '供需服务企业荣誉' // 业务描述
}, {
  'route_uuid': '28530fdc-1896-4f0e-819d-f035893b781e', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/service/enterpriseTrends', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_enterprise_dynamics', // 业务栏目-编码
  'cloumn_description': '供需服务-企业动态', // 业务栏目-描述
  'business_description': '供需服务企业动态' // 业务描述
}, {
  'route_uuid': 'ea0c009a-ac81-4239-9eb5-877522f373ae', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/service/list', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_service_list', // 业务栏目-编码
  'cloumn_description': '供需服务-服务商列表', // 业务栏目-描述
  'business_description': '供需服务服务商列表' // 业务描述
}, {
  'route_uuid': 'd4722d4b-1ad3-4b5e-9746-eb11d89f38bb', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/service/CaseDetails', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '典型案例', // 业务模块描述
  'cloumn_code': 'supply_case', // 业务栏目-编码
  'cloumn_description': '典型案例-供需服务-案例详情', // 业务栏目-描述
  'business_description': '典型案例供需服务案例详情' // 业务描述
}, {
  'route_uuid': 'fd5d2a64-ae8d-4678-8ea3-d0870911a58e', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/service', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_service_home', // 业务栏目-编码
  'cloumn_description': '供需服务-服务商主页', // 业务栏目-描述
  'business_description': '供需服务服务商主页' // 业务描述
}, {
  'route_uuid': 'f5af0d0a-deeb-46c9-9cfc-92cef2344c36', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/servicelist/placeorder', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_enterprise_dynamics_service', // 业务栏目-编码
  'cloumn_description': '供需服务-详情', // 业务栏目-描述
  'business_description': '供需服务供需服务详情' // 业务描述
}, {
  'route_uuid': 'ed416639-dea4-4c7c-86ff-51672b8ebfb3', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/servicelist/servicedetails', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_enterprise_dynamics_servicels', // 业务栏目-编码
  'cloumn_description': '供需服务-详情介绍页', // 业务栏目-描述
  'business_description': '供需服务供需服务详情介绍页' // 业务描述
}, {
  'route_uuid': '87ae36ff-ffb0-4870-9bbf-cfec377e1e13', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/servicelist/zhifu', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_payment_successful', // 业务栏目-编码
  'cloumn_description': '供需服务-支付成功', // 业务栏目-描述
  'business_description': '供需服务支付成功' // 业务描述
}, {
  'route_uuid': 'a99b1490-5133-41bc-8090-cdb94fe58ef5', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/supplylast', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_payment_checkin', // 业务栏目-编码
  'cloumn_description': '供需服务-服务商入住流程', // 业务栏目-描述
  'business_description': '供需服务服务商入住流程' // 业务描述
}, {
  'route_uuid': 'fa8f4a1b-e5b2-483d-bf1b-6e961c3845ac', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/financial', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_energy_finance', // 业务栏目-编码
  'cloumn_description': '供需服务-能源金融', // 业务栏目-描述
  'business_description': '供需服务能源金融' // 业务描述
}, {
  'route_uuid': 'd13e5e05-70a9-4fb0-9a28-128da2478120', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/purchaseRequisition', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_purchase', // 业务栏目-编码
  'cloumn_description': '供需服务-采购单填写', // 业务栏目-描述
  'business_description': '供需服务采购单填写' // 业务描述
}, {
  'route_uuid': '8ebf5a72-1023-4671-be24-b7ebbce0de62', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/servicedetails', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_productdetails', // 业务栏目-编码
  'cloumn_description': '供需服务-产品详情', // 业务栏目-描述
  'business_description': '供需服务产品详情' // 业务描述
}, {
  'route_uuid': 'c48449b5-d900-4079-a73a-e777e1d9cf74', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/servicedetailsz', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_productdetailsequipment', // 业务栏目-编码
  'cloumn_description': '供需服务-产品详情设备', // 业务栏目-描述
  'business_description': '供需服务产品详情设备' // 业务描述
}, {
  'route_uuid': 'c48449b5-d900-4079-a73a-e777e1d9ca29', // 路由唯一标识
  'trackevent_path': '/supplyAndDemandServices/newPurchase', // 链接路径
  'trackevent_app': 'app.supplyAndDemandServices', // 模块名
  'module_code': 'supply', // 业务模块编码
  'module_description': '供需服务', // 业务模块描述
  'cloumn_code': 'supply_productdetailsequipment_caigou', // 业务栏目-编码
  'cloumn_description': '供需服务-全部采购', // 业务栏目-描述
  'business_description': '供需服务全部采购' // 业务描述
}, {
  'route_uuid': '86eb1dea-03ff-49ec-9aab-68e57fe073f1', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_home', // 业务栏目-编码
  'cloumn_description': '服务云市场-首页', // 业务栏目-描述
  'business_description': '服务云市场首页' // 业务描述
}, {
  'route_uuid': 'dd5212e5-76ed-4914-a9be-3ba694a61c1f', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/applicationMarket/energySearchPage', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_resultone', // 业务栏目-编码
  'cloumn_description': '服务云市场-搜索one', // 业务栏目-描述
  'business_description': '服务云市场搜索one' // 业务描述
}, {
  'route_uuid': 'b1783366-b49f-40a3-a75d-cc97fedc38d2', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/applicationMarket/serviceFuzzysearch', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_resulttwe', // 业务栏目-编码
  'cloumn_description': '服务云市场-搜索', // 业务栏目-描述
  'business_description': '服务云市场搜索' // 业务描述
}, {
  'route_uuid': '224834ef-f26e-479d-bc0e-6ae54170d68c', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/applicationMarket/serviceGooddetail', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_list', // 业务栏目-编码
  'cloumn_description': '服务云市场-列表-详情', // 业务栏目-描述
  'business_description': '服务云市场列表详情' // 业务描述
}, {
  'route_uuid': '7948152b-33b8-4b61-be5d-a85d3b74c1cb', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/applicationMarket/servicePaycomplete', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_success', // 业务栏目-编码
  'cloumn_description': '服务云市场-购买成功', // 业务栏目-描述
  'business_description': '服务云市场购买成功' // 业务描述
}, {
  'route_uuid': '113ebf8e-c800-4d6b-9240-12b40b4c6f79', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/serviceSubjectList/serviceSubjectDetail', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_subscribe', // 业务栏目-编码
  'cloumn_description': '服务云市场-订阅', // 业务栏目-描述
  'business_description': '服务云市场订阅' // 业务描述
}, {
  'route_uuid': 'f592ed94-8495-45fe-9066-a83a6e685589', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/serviceSubjectList/subjectShelves', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_shelf_shelf', // 业务栏目-编码
  'cloumn_description': '服务云市场-商品下架one', // 业务栏目-描述
  'business_description': '服务云市场商品下架one' // 业务描述
}, {
  'route_uuid': '6a273826-8657-4f1e-ab0c-7bdc1e047c4c', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/serviceSubjectList/serviceSubjectList', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_special_onelist', // 业务栏目-编码
  'cloumn_description': '服务云市场-专题列表one', // 业务栏目-描述
  'business_description': '服务云市场专题列表one' // 业务描述
}, {
  'route_uuid': 'a2eabe07-a0df-4ff5-9ed1-32b748c352f4', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/serviceSubjectList/servicewebList', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_software_list', // 业务栏目-编码
  'cloumn_description': '服务云市场-软件列表', // 业务栏目-描述
  'business_description': '服务云市场软件列表' // 业务描述
}, {
  'route_uuid': 'f10be94e-709a-40ab-bbdf-e323d5c9d8f4', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/applicationMarket/soldOut', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_shelf', // 业务栏目-编码
  'cloumn_description': '服务云市场-商品下架', // 业务栏目-描述
  'business_description': '服务云市场商品下架' // 业务描述
}, {
  'route_uuid': 'f3488eed-e6e9-416a-95c2-869f64a69b4c', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/dataFusionService', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_service', // 业务栏目-编码
  'cloumn_description': '服务云市场-数据融合服务页', // 业务栏目-描述
  'business_description': '服务云市场数据融合服务页' // 业务描述
}, {
  'route_uuid': '57a6f3fc-0b09-4dd5-926b-d97ebffd6447', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/dataFusionService/appList', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_application_list', // 业务栏目-编码
  'cloumn_description': '服务云市场-应用列表', // 业务栏目-描述
  'business_description': '服务云市场应用列表' // 业务描述
}, {
  'route_uuid': 'fc4512b5-e4d7-415c-8642-492864ffa69f', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/dataFusionService/devGooddetail', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_special_list', // 业务栏目-编码
  'cloumn_description': '服务云市场-专题列表', // 业务栏目-描述
  'business_description': '服务云市场专题列表' // 业务描述
}, {
  'route_uuid': '8f937de3-d4ee-4778-9b57-b2c57975af30', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/dataFusionService/devHome', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_development_capability', // 业务栏目-编码
  'cloumn_description': '服务云市场-开发能力', // 业务栏目-描述
  'business_description': '服务云市场开发能力' // 业务描述
}, {
  'route_uuid': 'df0872b6-07e6-4dfe-b453-5f0e25437141', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/developerServices/devHome', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_development_capability_core', // 业务栏目-编码
  'cloumn_description': '服务云市场-开放能力中心', // 业务栏目-描述
  'business_description': '服务云市场开放能力中心' // 业务描述
}, {
  'route_uuid': '62f5f602-a0c5-4f90-aeda-11979095a178', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/applicationMarket/serviceSubjectList/serviceSubjectDetail', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_development_capdetails', // 业务栏目-编码
  'cloumn_description': '服务云市场-服务云市场详情', // 业务栏目-描述
  'business_description': '服务云市场服务云市场详情' // 业务描述
}, {
  'route_uuid': 'd03aa20c-8d3d-411f-9732-38437c283764', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/applicationMarket/serviceSubjectList', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_development_capdetails_special', // 业务栏目-编码
  'cloumn_description': '服务云市场-专题列表页', // 业务栏目-描述
  'business_description': '服务云市场专题列表页' // 业务描述
}, {
  'route_uuid': 'b4f1a0de-b16c-452e-8787-5a0f81e3dbfd', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/dataFusionService/noData', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_maintenance_upgrade', // 业务栏目-编码
  'cloumn_description': '服务云市场-维护升级', // 业务栏目-描述
  'business_description': '服务云市场维护升级' // 业务描述
}, {
  'route_uuid': 'a2fb9c9e-266a-40ef-87f1-b2556cdbd2af', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/dataFusionDescription', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_data_fusionone', // 业务栏目-编码
  'cloumn_description': '服务云市场-数据融合服务one', // 业务栏目-描述
  'business_description': '服务云市场数据融合服务one' // 业务描述
}, {
  'route_uuid': '29ada6f2-5223-4b95-a3ff-ab1a41941fa8', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/dataServicesAll', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_data_fusiontwo', // 业务栏目-编码
  'cloumn_description': '服务云市场-数据融合服务two', // 业务栏目-描述
  'business_description': '服务云市场数据融合服务two' // 业务描述
}, {
  'route_uuid': '7ea37e05-99ee-4623-886d-604831970895', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/dataServicesDetail', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_data_fusion', // 业务栏目-编码
  'cloumn_description': '服务云市场-数据融合服务', // 业务栏目-描述
  'business_description': '服务云市场数据融合服务' // 业务描述
}, {
  'route_uuid': '60d25fbb-c254-46f3-a019-256fcff5bbdc', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/documentsSearch', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_search', // 业务栏目-编码
  'cloumn_description': '服务云市场-服务云搜索', // 业务栏目-描述
  'business_description': '服务云市场服务云搜索' // 业务描述
}, {
  'route_uuid': '25a75276-0103-4aae-86c9-002c477230b5', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/softwareSearch', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_software_query', // 业务栏目-编码
  'cloumn_description': '服务云市场-软件查询', // 业务栏目-描述
  'business_description': '服务云市场软件查询' // 业务描述
}, {
  'route_uuid': '1e2189a5-3b98-4c1f-aaed-f9bc545f123a', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/videoSearch', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_video_query', // 业务栏目-编码
  'cloumn_description': '服务云市场-视频查询', // 业务栏目-描述
  'business_description': '服务云市场视频查询' // 业务描述
}, {
  'route_uuid': '7afe9b81-407f-45ba-865d-65c4235353ad', // 路由唯一标识
  'trackevent_path': '/serviceCloudMarket/applicationMarket/servicewebList', // 链接路径
  'trackevent_app': 'app.serviceCloudMarket', // 模块名
  'module_code': 'servercloud', // 业务模块编码
  'module_description': '服务云市场', // 业务模块描述
  'cloumn_code': 'servicecloud_software_query_lis', // 业务栏目-编码
  'cloumn_description': '服务云市场-软件列表页', // 业务栏目-描述
  'business_description': '服务云市场软件列表页' // 业务描述
}, {
  'route_uuid': '389bd045-6388-4368-8bd5-b40fcfac3279', // 路由唯一标识
  'trackevent_path': '/search', // 链接路径
  'trackevent_app': 'app.search', // 模块名
  'module_code': 'search', // 业务模块编码
  'module_description': '全局查询', // 业务模块描述
  'cloumn_code': 'search', // 业务栏目-编码
  'cloumn_description': '全局查询', // 业务栏目-描述
  'business_description': '全局查询' // 业务描述
}, {
  'route_uuid': '6613eb5f-5e9d-48fb-ab49-11e6c647b0ce', // 路由唯一标识
  'trackevent_path': '/productsAndSolutions', // 链接路径
  'trackevent_app': 'app.productsAndSolutions', // 模块名
  'module_code': 'solution', // 业务模块编码
  'module_description': '解决方案', // 业务模块描述
  'cloumn_code': 'solution_home', // 业务栏目-编码
  'cloumn_description': '解决方案-首页', // 业务栏目-描述
  'business_description': '解决方案首页' // 业务描述
}, {
  'route_uuid': '10f2c35a-5fa3-4b18-92b6-5db12a9fe4da', // 路由唯一标识
  'trackevent_path': '/productsAndSolutions/list', // 链接路径
  'trackevent_app': 'app.productsAndSolutions', // 模块名
  'module_code': 'solution', // 业务模块编码
  'module_description': '解决方案', // 业务模块描述
  'cloumn_code': 'solution_list', // 业务栏目-编码
  'cloumn_description': '解决方案-列表', // 业务栏目-描述
  'business_description': '解决方案列表' // 业务描述
}, {
  'route_uuid': '4f7531ee-4c79-4c8d-8927-fad904bc2846', // 路由唯一标识
  'trackevent_path': '/productsAndSolutions/preview', // 链接路径
  'trackevent_app': 'app.productsAndSolutions', // 模块名
  'module_code': 'solution', // 业务模块编码
  'module_description': '解决方案', // 业务模块描述
  'cloumn_code': 'solution_detail', // 业务栏目-编码
  'cloumn_description': '解决方案-正文', // 业务栏目-描述
  'business_description': '解决方案正文' // 业务描述
}, {
  'route_uuid': '323d0765-232f-4798-a8a7-2d735be38735', // 路由唯一标识
  'trackevent_path': '/productsAndSolutions/serviceConsultation', // 链接路径
  'trackevent_app': 'app.productsAndSolutions', // 模块名
  'module_code': 'solution', // 业务模块编码
  'module_description': '解决方案', // 业务模块描述
  'cloumn_code': 'solution_service_information', // 业务栏目-编码
  'cloumn_description': '解决方案-服务咨询', // 业务栏目-描述
  'business_description': '解决方案服务咨询' // 业务描述
}, {
  'route_uuid': 'b04cc7ff-77f1-4c38-9b6d-46af024e567b', // 路由唯一标识
  'trackevent_path': '/access', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal_access_management', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-软件管理-接入管理', // 业务栏目-描述
  'business_description': '公共部分服务商软件管理接入管理' // 业务描述
}, {
  'route_uuid': '88b30a8c-ba20-4503-b0cc-58686320247a', // 路由唯一标识
  'trackevent_path': '/user-center-server-recommend', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_user_center_server_recommend', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-服务推荐', // 业务栏目-描述
  'business_description': '公共部分用户中心服务推荐' // 业务描述
}, {
  'route_uuid': '6b92530f-2ae8-4a1a-adf7-88b163b3e152', // 路由唯一标识
  'trackevent_path': '/service-center-server-recommend', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_service_center_server_recommend', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-服务推荐', // 业务栏目-描述
  'business_description': '公共部分服务商服务推荐' // 业务描述
}, {
  'route_uuid': 'bdbcd1a5-8164-4169-b12e-26d750891b67', // 路由唯一标识
  'trackevent_path': '/addAppRegister', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal Center_soft_Software', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-软件管理页', // 业务栏目-描述
  'business_description': '公共部分服务商软件管理页' // 业务描述
}, {
  'route_uuid': '86dfeebf-8132-484c-88df-a4f841811c60', // 路由唯一标识
  'trackevent_path': '/administrationedit', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Service management', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-服务管理修改', // 业务栏目-描述
  'business_description': '公共部分服务商服务管理修改' // 业务描述
}, {
  'route_uuid': '092f6af4-7240-4d3b-a901-695bc776a4bf', // 路由唯一标识
  'trackevent_path': '/administrationrelease', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_Publishing services', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-发布服务', // 业务栏目-描述
  'business_description': '公共部分服务商发布服务' // 业务描述
}, {
  'route_uuid': '9c6e7f33-c362-4804-8756-e344d096adba', // 路由唯一标识
  'trackevent_path': '/allmessage', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'solution_service_information', // 业务栏目-编码
  'cloumn_description': '公共部分-消息中心-全部信息', // 业务栏目-描述
  'business_description': '公共部分消息中心全部信息' // 业务描述
}, {
  'route_uuid': 'bfb3b240-d303-4022-b9d5-ae5b17ff108a', // 路由唯一标识
  'trackevent_path': '/applicationUpgrade', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Software management_upgrade', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-软件管理升级', // 业务栏目-描述
  'business_description': '公共部分服务商软件管理升级' // 业务描述
}, {
  'route_uuid': 'b1500d41-35f9-4f7a-9454-086320dd731b', // 路由唯一标识
  'trackevent_path': '/appManage', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Software management', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-软件管理', // 业务栏目-描述
  'business_description': '公共部分服务商软件管理' // 业务描述
}, {
  'route_uuid': '2de36c8e-3839-43bd-8c4a-d7645184e84f', // 路由唯一标识
  'trackevent_path': '/appRegisterDetail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Software management_details', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-软件管理详情', // 业务栏目-描述
  'business_description': '公共部分服务商软件管理详情' // 业务描述
}, {
  'route_uuid': '02143d9e-8e4e-4763-b768-64f76fb1b328', // 路由唯一标识
  'trackevent_path': '/artboard', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service personnel_management', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-人员管理', // 业务栏目-描述
  'business_description': '公共部分服务商人员管理' // 业务描述
}, {
  'route_uuid': '81a23bec-6e18-4c0a-9308-b8a9105a3383', // 路由唯一标识
  'trackevent_path': '/attentionStatistics', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Focus on statistics', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-关注统计', // 业务栏目-描述
  'business_description': '公共部分服务商关注统计' // 业务描述
}, {
  'route_uuid': '838903d6-dd47-47ec-a396-1738643c768c', // 路由唯一标识
  'trackevent_path': '/basicinformation', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service basic_information', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-基本资料', // 业务栏目-描述
  'business_description': '公共部分用户中心基本资料' // 业务描述
},
{
  'route_uuid': '09bbdd87-cf2b-499b-922a-5d2ff18e4a88', // 路由唯一标识
  'trackevent_path': '/account-cancellation', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service account_cancellation', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-基本资料-账户注销', // 业务栏目-描述
  'business_description': '公共部分用户中心基本资料账户注销' // 业务描述
},
{
  'route_uuid': '42e1795c-3064-4867-962b-dd268a5afee1', // 路由唯一标识
  'trackevent_path': '/basics', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal Center_business managementone', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-企业管理-基本资料', // 业务栏目-描述
  'business_description': '公共部分用户中心企业管理基本资料' // 业务描述
}, {
  'route_uuid': '3a937aff-d66e-4120-9313-510b4740f1fb', // 路由唯一标识
  'trackevent_path': '/bindemail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal Center_mailbox', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-绑定邮箱', // 业务栏目-描述
  'business_description': '公共部分用户中心绑定邮箱' // 业务描述
}, {
  'route_uuid': 'fd5619cf-a201-4d0c-97b7-443a84210581', // 路由唯一标识
  'trackevent_path': '/businessadministration', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal Center_business management', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-企业管理', // 业务栏目-描述
  'business_description': '公共部分用户中心企业管理' // 业务描述
}, {
  'route_uuid': '2039cf7f-cf4a-4873-b626-353d44f3ec48', // 路由唯一标识
  'trackevent_path': '/caseadd', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '典型案例', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_iProgramme Management_case', // 业务栏目-编码
  'cloumn_description': '典型案例-服务商-案例管理新增案例', // 业务栏目-描述
  'business_description': '典型案例服务商案例管理新增案例' // 业务描述
}, {
  'route_uuid': 'bf688d79-6aae-48e0-b861-9dcef906d156', // 路由唯一标识
  'trackevent_path': '/caseedit', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '典型案例', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_iProgramme Management', // 业务栏目-编码
  'cloumn_description': '典型案例-服务商-案例管理编辑案例', // 业务栏目-描述
  'business_description': '典型案例服务商案例管理编辑案例' // 业务描述
}, {
  'route_uuid': '6224b450-fe70-45f9-b1d1-adb3d0768688', // 路由唯一标识
  'trackevent_path': '/CaseManagement', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '典型案例', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_iProgramme Management_Administration', // 业务栏目-编码
  'cloumn_description': '典型案例-服务商-案例管理', // 业务栏目-描述
  'business_description': '典型案例服务商案例管理' // 业务描述
}, {
  'route_uuid': '1df698d4-541b-495c-b8e8-f2312bd2f90b', // 路由唯一标识
  'trackevent_path': '/certification', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal Center_business managementtwo', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-企业认证', // 业务栏目-描述
  'business_description': '公共部分用户中心企业认证' // 业务描述
}, {
  'route_uuid': 'b82c2928-0f56-45df-b6e6-5c948022dc55', // 路由唯一标识
  'trackevent_path': '/companyDynamic', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service Enterprise_dynamics', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-企业动态', // 业务栏目-描述
  'business_description': '公共部分服务商企业动态' // 业务描述
}, {
  'route_uuid': '2f34c663-da8c-4c26-b6fd-93bedab119c2', // 路由唯一标识
  'trackevent_path': '/companyHome', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_edit', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-主页维护', // 业务栏目-描述
  'business_description': '公共部分服务商主页维护' // 业务描述
}, {
  'route_uuid': 'a253238a-df8b-4cda-af69-2daa26549b7f', // 路由唯一标识
  'trackevent_path': '/companyMaintain', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_New product maintenance', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-新品维护', // 业务栏目-描述
  'business_description': '公共部分服务商新品维护' // 业务描述
}, {
  'route_uuid': 'bba142d9-66c4-49c4-8739-6c009ffaf074', // 路由唯一标识
  'trackevent_path': '/consNo', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_service_account_number_management', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-户号管理', // 业务栏目-描述
  'business_description': '公共部用户中心分户号管理' // 业务描述
}, {
  'route_uuid': '4befdca0-6139-410a-9ae8-d3b3ba5738b1', // 路由唯一标识
  'trackevent_path': '/contributeDetail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public my_contribution', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-我的投稿', // 业务栏目-描述
  'business_description': '公共部分用户中心我的投稿' // 业务描述
}, {
  'route_uuid': '95c58933-598a-4dd4-afe0-897adb668bfc', // 路由唯一标识
  'trackevent_path': '/dataanalyse', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Data analysis_analysis', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-数据分析', // 业务栏目-描述
  'business_description': '公共部分服务商数据分析' // 业务描述
}, {
  'route_uuid': '81f0842b-6d53-4e49-9bb7-00cb56b132fe', // 路由唯一标识
  'trackevent_path': '/editemail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public Modify_mailbox', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-修改邮箱', // 业务栏目-描述
  'business_description': '公共部分用户中心修改邮箱' // 业务描述
}, {
  'route_uuid': '1d140e88-0783-4da3-b40a-e86244e43da7', // 路由唯一标识
  'trackevent_path': '/editpassword', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public change_password', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-修改密码', // 业务栏目-描述
  'business_description': '公共部分用户中心修改密码' // 业务描述
}, {
  'route_uuid': '11cd8a9c-71ba-4081-b157-094ba8285a2b', // 路由唯一标识
  'trackevent_path': '/editScenario', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_Application scheme', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-申请加入方案库', // 业务栏目-描述
  'business_description': '公共部分服务商申请加入方案库' // 业务描述
}, {
  'route_uuid': '08b0fd9c-41c1-4b74-82a5-e5defc55c842', // 路由唯一标识
  'trackevent_path': '/energyReport', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service Comprehensive energy_efficiency_diagnosis_report', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-综合能效诊断报告', // 业务栏目-描述
  'business_description': '公共部分用户中心综合能效诊断报告' // 业务描述
}, {
  'route_uuid': '53bac136-74da-4b43-b13a-b141fa322e15', // 路由唯一标识
  'trackevent_path': '/energyReport/report', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_huhao_diagnosis', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-综合能效诊断报告-我的诊断报告', // 业务栏目-描述
  'business_description': '公共部分用户中心综合能效诊断报告-带停留时长' // 业务描述
}, {
  'route_uuid': '7dc02b2d-ef22-40dd-95a3-feddf13cd6f1', // 路由唯一标识
  'trackevent_path': '/evaluate', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public evaluate', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-评价页', // 业务栏目-描述
  'business_description': '公共部分服务商评价页' // 业务描述
}, {
  'route_uuid': '32640931-3a5e-4e1f-81a9-6f12303199ca', // 路由唯一标识
  'trackevent_path': '/evaluateDetail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public software_evaluation_evaluate', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-软件评价one', // 业务栏目-描述
  'business_description': '公共部分服务商软件评价one' // 业务描述
}, {
  'route_uuid': '62c58eae-b5ba-4fa3-b0db-00e1d0a06f7e', // 路由唯一标识
  'trackevent_path': '/evaluateDetails', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public report_evaluation', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-报告评价', // 业务栏目-描述
  'business_description': '公共部分服务商报告评价' // 业务描述
}, {
  'route_uuid': 'cdb0139d-bc0d-429b-8957-18d8a1b04d22', // 路由唯一标识
  'trackevent_path': '/evaluateManage', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public software_evaluation', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-软件评价', // 业务栏目-描述
  'business_description': '公共部分服务商软件评价' // 业务描述
}, {
  'route_uuid': 'e33b8463-dbeb-40c7-bb09-880322411a85', // 路由唯一标识
  'trackevent_path': '/feedBack', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public feedback_details', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-反馈详情', // 业务栏目-描述
  'business_description': '公共部分服务商反馈详情' // 业务描述
}, {
  'route_uuid': '7be9bc44-e9c6-415e-b560-def335239784', // 路由唯一标识
  'trackevent_path': '/feedBackDetail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Feedback management_feedbacks', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-反馈管理页', // 业务栏目-描述
  'business_description': '公共部分服务商反馈管理页' // 业务描述
}, {
  'route_uuid': '50c6d4ae-9d3c-490f-b2d3-8e675cd74f6a', // 路由唯一标识
  'trackevent_path': '/feedbackDetails', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Feedback management_report', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-报告反馈页', // 业务栏目-描述
  'business_description': '公共部分服务商报告反馈页' // 业务描述
}, {
  'route_uuid': '88dfa519-76e1-4311-b0c9-230bbb7bfa02', // 路由唯一标识
  'trackevent_path': '/feedBackForm', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Feedback management_feedback', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-新增反馈', // 业务栏目-描述
  'business_description': '公共部分服务商新增反馈' // 业务描述
}, {
  'route_uuid': '61405773-3cdc-4f78-8e9a-69f5f70cc453', // 路由唯一标识
  'trackevent_path': '/feedBackManage', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Feedback management', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-反馈管理', // 业务栏目-描述
  'business_description': '公共部分服务商反馈管理' // 业务描述
}, {
  'route_uuid': '1db8fd4d-ef86-42f5-89f6-7596d43454ed', // 路由唯一标识
  'trackevent_path': '/feedbackManagement', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Feedback management_reports', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-报告反馈', // 业务栏目-描述
  'business_description': '公共部分服务商报告反馈' // 业务描述
}, {
  'route_uuid': '791c2f22-3f76-4bba-9332-332247d2ab57', // 路由唯一标识
  'trackevent_path': '/feedbackRecord', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Feedback_feedback_record', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-反馈记录', // 业务栏目-描述
  'business_description': '公共部分服务商反馈记录' // 业务描述
}, {
  'route_uuid': '8749ee5e-7388-42d3-a8f2-ab7fb1507f9f', // 路由唯一标识
  'trackevent_path': '/groupmanagement', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Feedback_group_management', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-分组管理', // 业务栏目-描述
  'business_description': '公共部分用户中心分组管理' // 业务描述
}, {
  'route_uuid': '4f56e400-215c-4848-a216-df8564a2928d', // 路由唯一标识
  'trackevent_path': '/hanloging', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_release_dynamics', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-发布动态', // 业务栏目-描述
  'business_description': '公共部分用户中心发布动态' // 业务描述
}, {
  'route_uuid': '5a3aaee8-d943-4fcb-aa6e-25a6709d0e4f', // 路由唯一标识
  'trackevent_path': '/home', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_home', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-首页', // 业务栏目-描述
  'business_description': '公共部分用户中心首页' // 业务描述
}, {
  'route_uuid': '638966bc-4d9b-4338-8992-d138af1b10ff', // 路由唯一标识
  'trackevent_path': '/information', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service_information_management', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-信息管理', // 业务栏目-描述
  'business_description': '公共部分用户中心信息管理' // 业务描述
}, {
  'route_uuid': '5f5e605e-2104-4fb9-aa61-784867e79ceb', // 路由唯一标识
  'trackevent_path': '/InquiryManagement', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Inquiry management', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-询盘管理', // 业务栏目-描述
  'business_description': '公共部分服务商询盘管理' // 业务描述
}, {
  'route_uuid': '09a49748-8360-4ef3-aa59-a40de5e07b45', // 路由唯一标识
  'trackevent_path': '/issueNeed', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service release_requirements', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-发布需求', // 业务栏目-描述
  'business_description': '公共部分服务商发布需求' // 业务描述
}, {
  'route_uuid': 'c1831545-cf84-42ec-8924-4be80f52b250', // 路由唯一标识
  'trackevent_path': '/liveData', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service live_data', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-直播数据', // 业务栏目-描述
  'business_description': '公共部分用户中心直播数据' // 业务描述
}, {
  'route_uuid': 'a78fc081-150a-4f9b-9b6a-c6e9af33908a', // 路由唯一标识
  'trackevent_path': '/LiveHistory', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service_create_live_broadcast_establish', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-创建直播', // 业务栏目-描述
  'business_description': '公共部分用户中心创建直播' // 业务描述
}, {
  'route_uuid': '039d0261-fe15-42f5-94c9-0fd7fc26c00c', // 路由唯一标识
  'trackevent_path': '/liveManagement', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service_create_room_keeper', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-房间管理员', // 业务栏目-描述
  'business_description': '公共部分用户中心房间管理员' // 业务描述
}, {
  'route_uuid': 'c1b697a2-5ca4-4507-9be4-209fc07b13eb', // 路由唯一标识
  'trackevent_path': '/MakeAnAppointmentToLive', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service_create_live_broadcast', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-创建直播间', // 业务栏目-描述
  'business_description': '公共部分用户中心创建直播间' // 业务描述
}, {
  'route_uuid': 'a15d17ab-3286-4640-9fc8-30e3d4d2ef04', // 路由唯一标识
  'trackevent_path': '/modbilecode', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal Center_Bindiobile', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-修改手机号', // 业务栏目-描述
  'business_description': '公共部分用户中心修改手机号' // 业务描述
}, {
  'route_uuid': 'f67eba16-c606-4fc3-afa2-00c8b4055f73', // 路由唯一标识
  'trackevent_path': '/myApplication', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal Center_soft', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-定制软件', // 业务栏目-描述
  'business_description': '公共部分用户中心定制软件' // 业务描述
}, {
  'route_uuid': '52841082-7327-48de-a7a1-7f00ba423bf0', // 路由唯一标识
  'trackevent_path': '/onlineInterface', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public automatic_delivery', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-自动交付调试', // 业务栏目-描述
  'business_description': '公共部分服务商自动交付调试' // 业务描述
}, {
  'route_uuid': '428f6a35-cac9-463d-94f9-16bf8d3b539c', // 路由唯一标识
  'trackevent_path': '/operationAnalyse', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public operational_analysis', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-运营分析', // 业务栏目-描述
  'business_description': '公共部分服务商运营分析' // 业务描述
}, {
  'route_uuid': '56cc9dce-8bd7-4410-81fa-c18d032b8060', // 路由唯一标识
  'trackevent_path': '/operationManage', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public operation_management', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-运行管理', // 业务栏目-描述
  'business_description': '公共部分服务商运行管理' // 业务描述
}, {
  'route_uuid': '41e95170-a96f-4e4d-81dd-6db71789ad05', // 路由唯一标识
  'trackevent_path': '/operControlling', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Operation monitoring', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-运行监控', // 业务栏目-描述
  'business_description': '公共部分服务商运行监控' // 业务描述
}, {
  'route_uuid': '98604159-bbac-481e-a299-f9fd611ea882', // 路由唯一标识
  'trackevent_path': '/orderDetail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal Center_service_orderone', // 业务栏目-编码
  'cloumn_description': '公共部分-计费中心-订单详情one', // 业务栏目-描述
  'business_description': '公共部分计费中心订单详情one' // 业务描述
}, {
  'route_uuid': 'd4191e71-8401-49e0-9dd1-76a159b86755', // 路由唯一标识
  'trackevent_path': '/orderManage', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal Center_service_ordertwo', // 业务栏目-编码
  'cloumn_description': '公共部分-计费中心-订单详情two', // 业务栏目-描述
  'business_description': '公共部分计费中心订单详情two' // 业务描述
}, {
  'route_uuid': 'cf1ab7a3-bac7-4914-aa76-199c4c4dd541', // 路由唯一标识
  'trackevent_path': '/organization', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal organization_management', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-组织管理', // 业务栏目-描述
  'business_description': '公共部分用户中心组织管理' // 业务描述
}, {
  'route_uuid': '44cc0825-930e-4deb-8f78-19a51e58b16d', // 路由唯一标识
  'trackevent_path': '/providercome', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal service_provider_certification', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-服务商认证', // 业务栏目-描述
  'business_description': '公共部分服务商服务商认证' // 业务描述
}, {
  'route_uuid': 'd170af14-fb6a-4623-a2a5-9bd40bba5989', // 路由唯一标识
  'trackevent_path': '/readmessage', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal read_information', // 业务栏目-编码
  'cloumn_description': '公共部分-消息中心-已读信息', // 业务栏目-描述
  'business_description': '公共部分消息中心已读信息' // 业务描述
}, {
  'route_uuid': 'e20444f9-2f6e-48d6-8a9d-ec9c9ad61bf8', // 路由唯一标识
  'trackevent_path': '/record', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal customer_service_record', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-客服记录', // 业务栏目-描述
  'business_description': '公共部分用户中心客服记录' // 业务描述
}, {
  'route_uuid': '5106d872-6aa3-445a-badf-fcb2c950618c', // 路由唯一标识
  'trackevent_path': '/reportEvaluate', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal report_evaluation', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商—报告发布-报告评价', // 业务栏目-描述
  'business_description': '公共部分服务商报告发布报告评价' // 业务描述
}, {
  'route_uuid': '00892369-bcc4-44d3-987a-7cb59feba5d3', // 路由唯一标识
  'trackevent_path': '/reportManage', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Personal report_management', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商—报告发布-报告管理页', // 业务栏目-描述
  'business_description': '公共部分服务商报告发布报告管理页' // 业务描述
}, {
  'route_uuid': 'bf9eb78c-ed54-4479-a457-b0781e73a3a0', // 路由唯一标识
  'trackevent_path': '/reportOperationalAnalysis', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Data analysis', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商—报告发布-运行分析', // 业务栏目-描述
  'business_description': '公共部分服务商报告发布运行分析' // 业务描述
}, {
  'route_uuid': '18c6e5ff-a517-4f8a-8839-cf753bbbe566', // 路由唯一标识
  'trackevent_path': '/reportRegister', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Operation report_management', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商—报告发布-报告管理', // 业务栏目-描述
  'business_description': '公共部分服务商报告发布报告管理' // 业务描述
}, {
  'route_uuid': '40870572-529b-484a-bf01-0ab463536be1', // 路由唯一标识
  'trackevent_path': '/reportRegisterDetail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Operation summary_info', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-概要信息页', // 业务栏目-描述
  'business_description': '公共部分服务商概要信息页' // 业务描述
}, {
  'route_uuid': 'b6ac6a07-a2a6-4459-a9e5-3cdcc9954967', // 路由唯一标识
  'trackevent_path': '/resouecesDetail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Operation resource_application', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-资源申请', // 业务栏目-描述
  'business_description': '公共部分服务商资源申请' // 业务描述
}, {
  'route_uuid': '71090b25-6952-479f-9cdc-f3f5ef2b5f7f', // 路由唯一标识
  'trackevent_path': '/resourceApplyfor', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Operation resource_purchase', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-资源购买', // 业务栏目-描述
  'business_description': '公共部分服务商资源购买' // 业务描述
}, {
  'route_uuid': '13e93b7c-6bc8-4050-8a0b-28d708944bc0', // 路由唯一标识
  'trackevent_path': '/serviceCenter', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_serve', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-首页', // 业务栏目-描述
  'business_description': '公共部分服务商首页' // 业务描述
}, {
  'route_uuid': 'dcea26a0-4f9e-4a12-a528-6e0be236d13d', // 路由唯一标识
  'trackevent_path': '/serviceend', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Inquiry managements', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-询盘管理', // 业务栏目-描述
  'business_description': '公共部分用户中心询盘管理' // 业务描述
}, {
  'route_uuid': 'd771c974-fc5a-453a-b0d1-a478fcdbc990', // 路由唯一标识
  'trackevent_path': '/ServiceEvaluation', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_Software evaluation', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-服务评价', // 业务栏目-描述
  'business_description': '公共部分服务商服务评价' // 业务描述
}, {
  'route_uuid': 'e4e87e9f-da9d-4e60-92c1-4a41b58bce44', // 路由唯一标识
  'trackevent_path': '/servicelast', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_Release programme_management', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-方案管理', // 业务栏目-描述
  'business_description': '公共部分服务商方案管理' // 业务描述
}, {
  'route_uuid': '216ef2b9-154e-4fb0-bf7f-90485cd856a6', // 路由唯一标识
  'trackevent_path': '/servicemyReport', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_Release my_report', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-我的报告', // 业务栏目-描述
  'business_description': '公共部分服务商我的报告' // 业务描述
}, {
  'route_uuid': '1d339fe1-99f1-47ff-9502-2a3b9ba268ed', // 路由唯一标识
  'trackevent_path': '/softwareRegister', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_Release summary_fo', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-概要消息', // 业务栏目-描述
  'business_description': '公共部分服务商概要消息' // 业务描述
}, {
  'route_uuid': '74e286d8-8b03-45b3-8ee1-368993862480', // 路由唯一标识
  'trackevent_path': '/softwareRegisterDetail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_Release summary_info', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-概要信息', // 业务栏目-描述
  'business_description': '公共部分服务商概要信息' // 业务描述
}, {
  'route_uuid': 'f91ed1c2-df83-4e70-9b32-2f901a16d8e5', // 路由唯一标识
  'trackevent_path': '/softwareUpgrade', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_Release upgrade_instructions', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-升级说明', // 业务栏目-描述
  'business_description': '公共部分服务商升级说明' // 业务描述
}, {
  'route_uuid': '61050767-0285-41e3-bdc1-eee205c9ff1c', // 路由唯一标识
  'trackevent_path': '/statistics', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_Release customer_service_statistics', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-客服统计', // 业务栏目-描述
  'business_description': '公共部分服务商客服统计' // 业务描述
}, {
  'route_uuid': 'b5bd96f7-1a65-464a-9c4c-e99ce9d36c7b', // 路由唯一标识
  'trackevent_path': '/submitFeedback', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_Release submit_feedback', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-提交反馈', // 业务栏目-描述
  'business_description': '公共部分服务商提交反馈' // 业务描述
}, {
  'route_uuid': 'e61a3330-3485-4b97-9e5f-af4d8125bf23', // 路由唯一标识
  'trackevent_path': '/thematicEvaluation', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_Release_evaluate', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-评价', // 业务栏目-描述
  'business_description': '公共部分服务商评价' // 业务描述
}, {
  'route_uuid': '4ba64c44-ce9f-413e-97c3-8abfe5acc7e1', // 路由唯一标识
  'trackevent_path': '/unreadmessage', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_unread_information', // 业务栏目-编码
  'cloumn_description': '公共部分-消息中心-未读信息', // 业务栏目-描述
  'business_description': '公共部分消息中心未读信息' // 业务描述
}, {
  'route_uuid': 'ed4d65fb-22cf-4369-9302-968128eaeb5f', // 路由唯一标识
  'trackevent_path': '/updateNeed', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_modify_requirements', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-修改需求', // 业务栏目-描述
  'business_description': '公共部分用户中心修改需求' // 业务描述
}, {
  'route_uuid': '342b60c3-1664-47cc-80fd-e50b4811eb3a', // 路由唯一标识
  'trackevent_path': '/user', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_security_management', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-安全管理', // 业务栏目-描述
  'business_description': '公共部分用户中心安全管理' // 业务描述
}, {
  'route_uuid': '342b60c3-1664-47cc-80fd-e50b4811we23', // 路由唯一标识
  'trackevent_path': '/loginHistory', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_security_denglulishi', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-登录历史', // 业务栏目-描述
  'business_description': '公共部分用户中心登录历史' // 业务描述
}, {
  'route_uuid': '901d6c75-e8b2-4dfd-92c5-596a3f14d142', // 路由唯一标识
  'trackevent_path': '/usercertification/cert', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_real_name_authentication-ord', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-实名认证ord', // 业务栏目-描述
  'business_description': '公共部分用户中心实名认证ord' // 业务描述
}, {
  'route_uuid': 'dcd16d55-457a-4e75-ba1e-9e1eb0493144', // 路由唯一标识
  'trackevent_path': '/usercertification', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_real_name_authentication', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-实名认证', // 业务栏目-描述
  'business_description': '公共部分用户中心实名认证' // 业务描述
}, {
  'route_uuid': 'd9521c81-02fe-4f24-99c9-637a1a16924d', // 路由唯一标识
  'trackevent_path': '/usercertification/L1', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_security_authentication1', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-L1认证', // 业务栏目-描述
  'business_description': '公共部分用户中心L1认证' // 业务描述
}, {
  'route_uuid': 'a85f925a-4d0b-4c11-8840-44159391f11e', // 路由唯一标识
  'trackevent_path': '/usercertification/L2_FACE', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_security_authentication2', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-l2认证', // 业务栏目-描述
  'business_description': '公共部分用户中心l2认证' // 业务描述
}, {
  'route_uuid': 'd234d307-4eab-4e7b-9b0e-8aabd344b11f', // 路由唯一标识
  'trackevent_path': '/workorder', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_service_record', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-服务记录', // 业务栏目-描述
  'business_description': '公共部分服务商服务记录' // 业务描述
}, {
  'route_uuid': '7796bbb0-60ae-44b0-aeb3-a90072e8680e', // 路由唯一标识
  'trackevent_path': '/workorderAdd', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_business_application', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-工单的业务申请', // 业务栏目-描述
  'business_description': '公共部分服务商工单的业务申请' // 业务描述
}, {
  'route_uuid': 'fbfa22fd-271f-4562-b66b-9a7094a24eaf', // 路由唯一标识
  'trackevent_path': '/workorderComment', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_business_comment', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-发表评论', // 业务栏目-描述
  'business_description': '公共部分服务商发表评论' // 业务描述
}, {
  'route_uuid': '9a26db57-9c30-4c94-9036-e5fc45bb0db7', // 路由唯一标识
  'trackevent_path': '/workorderCommentDetail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_view_comments', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-查看评论', // 业务栏目-描述
  'business_description': '公共部分服务商查看评论' // 业务描述
}, {
  'route_uuid': '4875a648-13cc-48b6-8ba8-3bbc69c2c6d0', // 路由唯一标识
  'trackevent_path': '/workorderDemand', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_demand_response', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-需求响应-工单首页', // 业务栏目-描述
  'business_description': '公共部分用户中心需求响应工单首页' // 业务描述
}, {
  'route_uuid': '1ffaf2f9-4f0f-496b-bf64-b430cf091766', // 路由唯一标识
  'trackevent_path': '/workorderDetail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_demand_maintenance_Operation', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-省侧应用-工单详情', // 业务栏目-描述
  'business_description': '公共部分用户中心省侧应用工单详情' // 业务描述
}, {
  'route_uuid': '069e465e-5187-4b42-aa46-e43a4f1b06b8', // 路由唯一标识
  'trackevent_path': '/workorderEnergy', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_demand_maintenance', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-能效管理-工单首页', // 业务栏目-描述
  'business_description': '公共部分用户中心能效管理工单首页' // 业务描述
}, {
  'route_uuid': '248aa2b5-a87a-436a-beab-3e7aa28f4cfb', // 路由唯一标识
  'trackevent_path': '/workorderOps', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service provider_index_demand_maintenancetwo', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-智能运维-工单首页', // 业务栏目-描述
  'business_description': '公共部分用户中心智能运维工单首页' // 业务描述
}, {
  'route_uuid': '867089e5-f28e-492d-9d73-babbbf3d2df7', // 路由唯一标识
  'trackevent_path': '/orderManagementServiceProvider', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service order_management', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-订单管理', // 业务栏目-描述
  'business_description': '公共部分服务商订单管理' // 业务描述
}, {
  'route_uuid': 'ba89d656-c12b-4e92-a2ee-5f19a0f5948e', // 路由唯一标识
  'trackevent_path': '/orderManagementServiceProviderDetail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service my_order', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-我的订单', // 业务栏目-描述
  'business_description': '公共部分服务商我的订单' // 业务描述
}, {
  'route_uuid': 'c4cd4780-a06a-4691-b33a-064cdfea5ddb', // 路由唯一标识
  'trackevent_path': '/userContract', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service my_contract', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-我的合同', // 业务栏目-描述
  'business_description': '公共部分用户中心我的合同' // 业务描述
}, {
  'route_uuid': '2520c4f1-e8b9-40d4-971e-30e1291d4923', // 路由唯一标识
  'trackevent_path': '/custOrderCus', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service orderlist', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-订单列表', // 业务栏目-描述
  'business_description': '公共部分用户中心订单列表' // 业务描述
}, {
  'route_uuid': 'efbe7263-0b79-40e8-95ea-ac6dea62a55f', // 路由唯一标识
  'trackevent_path': '/custOrderCusDetail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service order_details', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-订单详情', // 业务栏目-描述
  'business_description': '公共部分用户中心订单详情' // 业务描述
}, {
  'route_uuid': '602fbde9-b64b-42a3-bca1-1f9ad348dad8', // 路由唯一标识
  'trackevent_path': '/serviceProviderContract', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service contract_list', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-合同列表', // 业务栏目-描述
  'business_description': '公共部分服务商合同列表' // 业务描述
}, {
  'route_uuid': '6eb54d3c-c190-49d8-832a-b95b15063c94', // 路由唯一标识
  'trackevent_path': '/usercertification/L2_IMG', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public part_Service_L2_IMG', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-实名认证-证件照认证', // 业务栏目-描述
  'business_description': '公共部分用户中心实名认证证件照认证' // 业务描述
}, {
  'route_uuid': '3c101374-5097-482c-9136-c2c12dec1696', // 路由唯一标识
  'trackevent_path': '/administration', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public service_management', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-服务商-服务管理', // 业务栏目-描述
  'business_description': '公共部分服务商中心的服务管理' // 业务描述
}, {
  'route_uuid': '76748bfe-af0b-4ce6-b978-7c819e26d3c7', // 路由唯一标识
  'trackevent_path': '/userPurchases', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public service_management_purchases', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-我的采购', // 业务栏目-描述
  'business_description': '公共部分用户中心我的采购' // 业务描述
}, {
  'route_uuid': '14f5aa93-1386-4bfd-821a-923f82935670', // 路由唯一标识
  'trackevent_path': '/evaluationofInvitation', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public service_management_purchases_pingjia', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-邀请评价', // 业务栏目-描述
  'business_description': '公共部分用户中心邀请评价' // 业务描述
}, {
  'route_uuid': '134eb2a6-3d4e-4e5a-adc0-fd54c2d549b1', // 路由唯一标识
  'trackevent_path': '/theorderlist', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public service_management_purchases_Providerlist', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-采购列表', // 业务栏目-描述
  'business_description': '公共部分服务商采购列表' // 业务描述
}, {
  'route_uuid': '2edb592c-d612-428d-9a1c-c3a53494abba', // 路由唯一标识
  'trackevent_path': '/dryingevaluation', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public service_management_purchases_pingjialis', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-晒单评价列表', // 业务栏目-描述
  'business_description': '公共部分服务商晒单评价列表' // 业务描述
}, {
  'route_uuid': '13104e41-434d-408e-ae6d-f96138af68bf', // 路由唯一标识
  'trackevent_path': '/dryingevaluationdetail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public service_management_purchases_pingjiaxiangqing', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-晒单评价详情', // 业务栏目-描述
  'business_description': '公共部分服务商晒单评价详情' // 业务描述
}, {
  'route_uuid': 'eb6c3400-be2b-4cbe-b27b-b5621347b0e2', // 路由唯一标识
  'trackevent_path': '/orderevaluatemanage', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public service_management_purchases_shaidanpingjia', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-晒单评价', // 业务栏目-描述
  'business_description': '公共部分服务商晒单评价' // 业务描述
}, {
  'route_uuid': 'aaa2d5ce-803e-4e3f-ab5e-b5305ace3348', // 路由唯一标识
  'trackevent_path': '/serviceApplyEntrance', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_service_apply_entrance', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-应用入口', // 业务栏目-描述
  'business_description': '公共部分服务商应用入口' // 业务描述
}, {
  'route_uuid': '8c169197-3979-45f8-b697-d5a36e78530a', // 路由唯一标识
  'trackevent_path': '/servicePointManage', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_service_point_manage', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-积分管理', // 业务栏目-描述
  'business_description': '公共部分服务商积分管理' // 业务描述
}, {
  'route_uuid': '7973f1e6-10f8-43b3-84fe-6a4b41ac30ed', // 路由唯一标识
  'trackevent_path': '/servicePlatBehavior/activity', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_servicePlatBehavior_activity', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-平台行为管理-我的活动', // 业务栏目-描述
  'business_description': '公共部分服务商平台行为管理我的活动' // 业务描述
}, {
  'route_uuid': '50715b8d-3c1d-4e7e-9d40-2d23c4fc80cb', // 路由唯一标识
  'trackevent_path': '/servicePlatBehavior/plan', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_servicePlatBehavior_plan', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-平台行为管理-我的生态计划', // 业务栏目-描述
  'business_description': '公共部分服务商平台行为管理我的生态计划' // 业务描述
}, {
  'route_uuid': 'a5fdadcd-fee9-4d4b-9b60-0741acb48bd5', // 路由唯一标识
  'trackevent_path': '/servicePlatBehavior/history', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_servicePlatBehavio_history', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-平台行为管理-我的浏览记录', // 业务栏目-描述
  'business_description': '公共部分服务商平台行为管理我的浏览记录' // 业务描述
}, {
  'route_uuid': 'dbcd7552-b766-4f10-b19f-d68a8af74cbf', // 路由唯一标识
  'trackevent_path': '/servicePlatBehavior/praise', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_servicePlatBehavior_praise', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-平台行为管理-我的点赞', // 业务栏目-描述
  'business_description': '公共部分服务商平台行为管理我的点赞' // 业务描述
}, {
  'route_uuid': 'e20ee9de-57b0-4165-bbe8-c45383a81f78', // 路由唯一标识
  'trackevent_path': '/servicePlatBehavior/collect', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_servicePlatBehavior_collect', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商-平台行为管理-我的收藏', // 业务栏目-描述
  'business_description': '公共部分服务商平台行为管理我的收藏' // 业务描述
}, {
  'route_uuid': '5e169c01-c2a7-4021-b84f-86f9a854081a', // 路由唯一标识
  'trackevent_path': '/powerPay', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'Public electricity_payment', // 业务栏目-编码
  'cloumn_description': '公共部分-能源缴费', // 业务栏目-描述
  'business_description': '公共部分能源缴费' // 业务描述
}, {
  'route_uuid': '77606943-2c7e-4a55-8d2d-c1b8d4fd043b', // 路由唯一标识
  'trackevent_path': '/entranceAppApply', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore', // 业务栏目-编码
  'cloumn_description': '公共部分-光伏结算中心', // 业务栏目-描述
  'business_description': '公共部分光伏结算中心' // 业务描述
}, {
  'route_uuid': '5d4a4664-8bf8-4d88-b694-7b22f238d063', // 路由唯一标识
  'trackevent_path': '/myApplication/province/entEnergy', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_Orderly_power_entEnergy', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-能效管理', // 业务栏目-描述
  'business_description': '公共部分用户中心能效管理' // 业务描述
}, {
  'route_uuid': '823e93d4-ab66-483f-94ee-1ae5f671426f', // 路由唯一标识
  'trackevent_path': '/myApplication/province/demandResponse', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_Orderly_power_demandResponse', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-需求响应', // 业务栏目-描述
  'business_description': '公共部分用户中心需求响应' // 业务描述
}, {
  'route_uuid': 'b33c347a-ba4f-4f59-992f-2e9d3332ecbe', // 路由唯一标识
  'trackevent_path': '/myApplication/province/intelligentOperation', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_Orderly_power_intelligentOperation', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-智能运维', // 业务栏目-描述
  'business_description': '公共部分用户中心智能运维' // 业务描述
}, {
  'route_uuid': '6472dfe0-49fc-4994-b3ac-7f069ad6eb70', // 路由唯一标识
  'trackevent_path': '/myApplication/province/ower', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_Orderly_power_consumption', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-有序用电', // 业务栏目-描述
  'business_description': '公共部分用户中心有序用电' // 业务描述
}, {
  'route_uuid': '8eafd94d-db51-449a-896d-d4a1dadc9744', // 路由唯一标识
  'trackevent_path': '/myApplication/province/energySumary', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_Overview', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-用能总览', // 业务栏目-描述
  'business_description': '公共部分用户中心用能总览' // 业务描述
}, {
  'route_uuid': '01ddd3bc-35da-45aa-9785-234a611ca215', // 路由唯一标识
  'trackevent_path': '/myApplication/province/app003', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_intelligent_control', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-智能管控', // 业务栏目-描述
  'business_description': '公共部分用户中心智能管控' // 业务描述
}, {
  'route_uuid': '6e176849-579f-45c7-9f0a-8363cc739e72', // 路由唯一标识
  'trackevent_path': '/myApplication/province/building', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_energy_optimization', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-楼宇用能优化', // 业务栏目-描述
  'business_description': '公共部分用户中心楼宇用能优化' // 业务描述
}, {
  'route_uuid': '1398c475-9241-4da0-8c3f-229f3f6a0d36', // 路由唯一标识
  'trackevent_path': '/myApplication/province/energyScada', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_energy', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-能源SCADA', // 业务栏目-描述
  'business_description': '公共部分用户中心能源SCADA' // 业务描述
}, {
  'route_uuid': '4f9fc7ce-41ce-411e-a170-33855516e670', // 路由唯一标识
  'trackevent_path': '/myApplication/province/infoCenter', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_information_center', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-客户信息中心', // 业务栏目-描述
  'business_description': '公共部分用户中心客户信息中心' // 业务描述
}, {
  'route_uuid': '2cd9d772-bfad-4a77-9516-df935faa4757', // 路由唯一标识
  'trackevent_path': '/myApplication/province/marketPower', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_electricity_sales', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-市场化售电', // 业务栏目-描述
  'business_description': '公共部分用户中心市场化售电' // 业务描述
}, {
  'route_uuid': '2d69dc29-7f86-47fd-81d3-b6bc6d14e92d', // 路由唯一标识
  'trackevent_path': '/myApplication/province/deviceLibrary', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_maintenance', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-电务运维', // 业务栏目-描述
  'business_description': '公共部分用户中心电务运维' // 业务描述
}, {
  'route_uuid': '53a49ccb-c2b1-424e-b9f8-422a86af5a0e', // 路由唯一标识
  'trackevent_path': '/assignedToTheRepairOrder', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_Orderlis', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-赋能工单-列表', // 业务栏目-描述
  'business_description': '公共部分用户中心赋能工单列表' // 业务描述
}, {
  'route_uuid': '22b42e1c-e84f-4f7d-b667-0c0d57886fed', // 路由唯一标识
  'trackevent_path': '/workOrderManagement', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_ement', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-赋能工单-详情', // 业务栏目-描述
  'business_description': '公共部分用户中心赋能工单详情' // 业务描述
}, {
  'route_uuid': '1d235846-572c-48e9-a3e1-d906d692b00f', // 路由唯一标识
  'trackevent_path': '/enable', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_enablehome', // 业务栏目-编码
  'cloumn_description': '公共部分-内部员工中心-赋能工单-首页', // 业务栏目-描述
  'business_description': '公共部分内部员工中心赋能工单首页' // 业务描述
}, {
  'route_uuid': '092e7d61-6a14-4f2b-943f-410be3ee407d', // 路由唯一标识
  'trackevent_path': '/enablelist', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_enablelis', // 业务栏目-编码
  'cloumn_description': '公共部分-内部员工中心-赋能工单赋能-知识体系', // 业务栏目-描述
  'business_description': '公共部分内部员工中心赋能工单赋能知识体系' // 业务描述
}, {
  'route_uuid': 'f69c2424-53e5-4afb-afc5-e688a3bfc3f0', // 路由唯一标识
  'trackevent_path': '/enabledetail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_enabledetail', // 业务栏目-编码
  'cloumn_description': '公共部分-内部员工中心-赋能工单赋能知识体系-详情', // 业务栏目-描述
  'business_description': '公共部分内部员工中心赋能工单详情' // 业务描述
}, {
  'route_uuid': '69abec49-6062-4c9e-b6d5-3463d161e637', // 路由唯一标识
  'trackevent_path': '/threeNewLectureHall', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_enablesanxing', // 业务栏目-编码
  'cloumn_description': '公共部分-内部员工中心-三新大讲堂', // 业务栏目-描述
  'business_description': '公共部分内部员工中心三新大讲堂' // 业务描述
}, {
  'route_uuid': 'bd2fe663-76e1-4425-afd0-44ed07664edf', // 路由唯一标识
  'trackevent_path': '/energyPay/record', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_user_energyPay_record', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-能源交费-交费记录查询', // 业务栏目-描述
  'business_description': '公共部分用户中心能源交费交费记录查询' // 业务描述
}, {
  'route_uuid': 'ff517002-6ff2-4eea-8f70-ee4503683646', // 路由唯一标识
  'trackevent_path': '/userApplyEntrance', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_puser_apply_entrance', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-应用入口', // 业务栏目-描述
  'business_description': '公共部分用户中心应用入口' // 业务描述
}, {
  'route_uuid': 'd9688919-49d0-4d8a-92c8-cacfe3b551d9', // 路由唯一标识
  'trackevent_path': '/userPointManage', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_user_point_manage', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-积分管理', // 业务栏目-描述
  'business_description': '公共部分用户中心积分管理' // 业务描述
}, {
  'route_uuid': '1ac57a50-5ad9-4f74-a6b3-99c044fd0c80', // 路由唯一标识
  'trackevent_path': '/energyMonitor/energyReport', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_puser_energyMonitor_energyReport', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-用能监测-用能分析报告', // 业务栏目-描述
  'business_description': '公共部分用户中心用能监测用能分析报告' // 业务描述
}, {
  'route_uuid': 'aacaa488-52d8-4806-bea7-8f9ad23e01fd', // 路由唯一标识
  'trackevent_path': '/energyMonitor/energyManage', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_user_energyMonitor_energyManage', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-用能监测-用能数据管理', // 业务栏目-描述
  'business_description': '公共部分用户中心用能监测用能数据管理' // 业务描述
}, {
  'route_uuid': '07c04e0f-c70a-4179-99d8-b5ac5df06645', // 路由唯一标识
  'trackevent_path': '/userPlatBehavior/activity', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_userPlatBehavior_activity', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-平台行为管理-我的活动', // 业务栏目-描述
  'business_description': '公共部分用户中心平台行为管理我的活动' // 业务描述
}, {
  'route_uuid': '51a45e0d-8a94-4a4a-8797-022bcfe683d5', // 路由唯一标识
  'trackevent_path': '/userPlatBehavior/plan', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_userEcologicalPlan', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-平台行为管理-我的生态计划', // 业务栏目-描述
  'business_description': '公共部分用户中心平台行为管理我的生态计划' // 业务描述
}, {
  'route_uuid': '413d02e5-fc1e-4656-a5aa-d1ac57ed8fbc', // 路由唯一标识
  'trackevent_path': '/userPlatBehavior/history', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_userPlatBehavior_history', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-平台行为管理-浏览记录', // 业务栏目-描述
  'business_description': '公共部分用户中心平台行为管理浏览记录' // 业务描述
}, {
  'route_uuid': 'fd77515e-c484-4089-a391-c19e70f6ceb7', // 路由唯一标识
  'trackevent_path': '/userPlatBehavior/praise', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_userPlatBehavior_praise', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-平台行为管理-我的点赞', // 业务栏目-描述
  'business_description': '公共部分用户中心平台行为管理我的点赞' // 业务描述
}, {
  'route_uuid': '66c8382f-48c3-4a04-b989-0c19128477a3', // 路由唯一标识
  'trackevent_path': '/userPlatBehavior/collect', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_userPlatBehavior_collect', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-平台行为管理-我的收藏', // 业务栏目-描述
  'business_description': '公共部分用户中心平台行为管理我的收藏' // 业务描述
}, {
  'route_uuid': '115df07a-2c06-41ff-b78c-121fb417b57b', // 路由唯一标识
  'trackevent_path': '/can-use-all', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'home', // 业务模块编码
  'module_description': '首页', // 业务模块描述
  'cloumn_code': 'home_canuseall', // 业务栏目-编码
  'cloumn_description': '首页-常用功能列表', // 业务栏目-描述
  'business_description': '首页常用功能列表' // 业务描述
}, {
  'route_uuid': '115df07a-2c06-41ff-b78c-121fb417b57a', // 路由唯一标识
  'trackevent_path': '/energy-hosting', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'home', // 业务模块编码
  'module_description': '首页', // 业务模块描述
  'cloumn_code': 'home_energyhosting', // 业务栏目-编码
  'cloumn_description': '首页-能源托管专题', // 业务栏目-描述
  'business_description': '首页能源托管专题' // 业务描述
}, {
  'route_uuid': '12sfg095-3j95-32ks-i93f-329ksjdn45kz4', // 路由唯一标识
  'trackevent_path': '/polymerization', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'home', // 业务模块编码
  'module_description': '首页', // 业务模块描述
  'cloumn_code': 'home_energyhosting_pingtai', // 业务栏目-编码
  'cloumn_description': '首页-省综资源聚合平台', // 业务栏目-描述
  'business_description': '首页省综资源聚合平台' // 业务描述
}, {
  'route_uuid': 'e9416b66-33bd-4a56-8438-77fd2b42f14e', // 路由唯一标识
  'trackevent_path': '/myApplication/province/energyAssistant', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_province_energy_assistant', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-公共机构能效服务', // 业务栏目-描述
  'business_description': '公共部分用户中心公共机构能效服务' // 业务描述
}, {
  'route_uuid': '3ba69fd8-427c-4bc8-af28-7c16a26910ec', // 路由唯一标识
  'trackevent_path': '/myApplication/province/industry', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_province_industry', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-工业企业能效服务', // 业务栏目-描述
  'business_description': '公共部分用户中心工业企业能效服务' // 业务描述
}, {
  'route_uuid': '90107eef-68bd-4080-9858-fbb06bc9a280', // 路由唯一标识
  'trackevent_path': '/energyAnalysisV1', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_energy_analysis_v1', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-能效服务监测分析', // 业务栏目-描述
  'business_description': '公共部分用户中心能效服务监测分析' // 业务描述
}, {
  'route_uuid': '3551cb36-b74b-4ca2-a8bf-f4f4c9d2f4d1', // 路由唯一标识
  'trackevent_path': '/governAnalysisV1', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_govern_analysis_v1', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-公共机构能效服务监测分析-全国页', // 业务栏目-描述
  'business_description': '公共部分用户中心公共机构能效服务监测分析全国页' // 业务描述
}, {
  'route_uuid': '7839f3ff-d870-4a9a-bd41-e976542bc41c', // 路由唯一标识
  'trackevent_path': '/governAnalysisProvince', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_govern_analysis_province', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-公共机构能效服务监测分析-省页面', // 业务栏目-描述
  'business_description': '公共部分用户中心公共机构能效服务监测分析省页面' // 业务描述
}, {
  'route_uuid': '2dc33ad8-50a6-4b9c-906c-73abd2d483af', // 路由唯一标识
  'trackevent_path': '/governAnalysisUser', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_govern_analysis_user', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-公共机构能效服务监测分析-用户页面', // 业务栏目-描述
  'business_description': '公共部分用户中心公共机构能效服务监测分析用户页面' // 业务描述
}, {
  'route_uuid': '8e03a71a-e4ce-4f6a-a8a0-e59ffe1a56e6', // 路由唯一标识
  'trackevent_path': '/industryAnalysisV1', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_industry_analysis_v1', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-工业企业能效服务监测分析', // 业务栏目-描述
  'business_description': '公共部分用户中心工业企业能效服务监测分析' // 业务描述
}, {
  'route_uuid': '31750989-728a-45a3-ba81-715ee33e290a', // 路由唯一标识
  'trackevent_path': '/industryAnalysisProvince', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_industry_analysis_province', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-工业企业能效服务监测分析-省页面', // 业务栏目-描述
  'business_description': '公共部分用户中心工业企业能效服务监测分析省页面' // 业务描述
}, {
  'route_uuid': 'b5d06a35-3c75-4efe-bef5-c4adbd3ab3a3', // 路由唯一标识
  'trackevent_path': '/industryAnalysisUser', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_industry_analysis_user', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-工业企业能效服务监测分析-用户页面', // 业务栏目-描述
  'business_description': '公共部分用户中心工业企业能效服务监测分析用户页面' // 业务描述
}, {
  'route_uuid': '4e490665-0922-4e84-ad00-5f952b10302d', // 路由唯一标识
  'trackevent_path': '/projectCenter', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_project_center', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-项目中心', // 业务栏目-描述
  'business_description': '公共部分用户中心项目中心' // 业务描述
}, {
  'route_uuid': '93c30723-9d8e-45e0-9388-fdf50d59a9cb', // 路由唯一标识
  'trackevent_path': 'laluate', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_project_center_evaluate', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-项目中心-查看评价', // 业务栏目-描述
  'business_description': '公共部分用户中心项目中心查看评价' // 业务描述
}, {
  'route_uuid': '9b848dfe-9aed-4da0-b0ca-3eec00dfdd00', // 路由唯一标识
  'trackevent_path': '/serviceCenter/projectManager', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_service_center_project_manager', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商中心-项目中心', // 业务栏目-描述
  'business_description': '公共部分服务商中心项目中心' // 业务描述
}, {
  'route_uuid': 'e4fc0ade-5b7c-45ea-89a5-b5569ed20fc6', // 路由唯一标识
  'trackevent_path': '/serviceCenter/projectManager/evaluate/detail', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_service_center_project_manager_evaluate_detail', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商中心-项目中心-查看评价', // 业务栏目-描述
  'business_description': '公共部分服务商中心项目中心查看评价' // 业务描述
}, {
  'route_uuid': '01c046ff-4aff-4363-b39e-7825322a5510', // 路由唯一标识
  'trackevent_path': '/serviceCenter/afterSale', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_service_center_after_sale', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商中心-售后管理', // 业务栏目-描述
  'business_description': '公共部分服务商中心售后管理' // 业务描述
}, {
  'route_uuid': '73a5b778-e5ce-481a-a0f4-a67e54567ea9', // 路由唯一标识
  'trackevent_path': '/serviceCenter/caseManager', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_service_center_case_manager', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商中心-方案管理', // 业务栏目-描述
  'business_description': '公共部分服务商中心方案管理' // 业务描述
}, {
  'route_uuid': 'dfd95c4d-c24e-4ba5-bb33-7370d51d399a', // 路由唯一标识
  'trackevent_path': '/serviceCenter/serverManager', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_service_center_server_manager', // 业务栏目-编码
  'cloumn_description': '公共部分-服务商中心-服务管理', // 业务栏目-描述
  'business_description': '公共部分服务商中心服务管理' // 业务描述
}, {
  'route_uuid': '0badbb39-6a31-4286-80fa-22c474f97fcf', // 路由唯一标识
  'trackevent_path': '/myApplication/province/energyCement', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_province_energy_cement', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-水泥行业能效服务', // 业务栏目-描述
  'business_description': '公共部分用户中心水泥行业能效服务' // 业务描述
}, {
  'route_uuid': 'a4bdc0af-2d03-4da7-a5cf-e98c11fb3c21', // 路由唯一标识
  'trackevent_path': '/myApplication/province/carbonPool', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_province_carbon_pool', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-双碳资源池', // 业务栏目-描述
  'business_description': '公共部分用户中心双碳资源池' // 业务描述
}, {
  'route_uuid': 'b0e324a1-7d6b-455c-86ee-2d56aa0d78fa', // 路由唯一标识
  'trackevent_path': '/myApplication/province/userEnergyStorage', // 链接路径
  'trackevent_app': 'app.my', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'my_home_paycore_province_user_energy_storage', // 业务栏目-编码
  'cloumn_description': '公共部分-用户中心-用户侧储能统计', // 业务栏目-描述
  'business_description': '公共部分用户中心用户侧储能统计' // 业务描述
}, {
  'route_uuid': 'cfe47fcb-f018-4a6c-a578-847bc6b37c5d', // 路由唯一标识
  'trackevent_path': '/workbench', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'home', // 业务模块编码
  'module_description': '企业工作台', // 业务模块描述
  'cloumn_code': 'home_workbench', // 业务栏目-编码
  'cloumn_description': '企业工作台', // 业务栏目-描述
  'business_description': '企业工作台' // 业务描述
}, {
  'route_uuid': '4cca6227-3396-46be-9e25-7d48ca6e537d', // 路由唯一标识
  'trackevent_path': '/workBench/moreReport2', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'home', // 业务模块编码
  'module_description': '企业工作台', // 业务模块描述
  'cloumn_code': 'home_workbench_moreReport2', // 业务栏目-编码
  'cloumn_description': '企业工作台-更多报告', // 业务栏目-描述
  'business_description': '企业工作台-更多报告' // 业务描述
}, {
  'route_uuid': 'bc6eb112-29dc-43b4-98ec-669194447301', // 路由唯一标识
  'trackevent_path': '/energy-cloud-guide', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'home_energy_cloud_guide', // 业务栏目-编码
  'cloumn_description': '公共部分-能源云-引导页', // 业务栏目-描述
  'business_description': '公共部分能源云引导页' // 业务描述
}, {
  'route_uuid': '0ce409a1-3689-4644-b20b-a939b4955f94', // 路由唯一标识
  'trackevent_path': '/energy-cloud', // 链接路径
  'trackevent_app': 'app.home', // 模块名
  'module_code': 'Public part', // 业务模块编码
  'module_description': '公共部分', // 业务模块描述
  'cloumn_code': 'home_energy_cloud', // 业务栏目-编码
  'cloumn_description': '公共部分-能源云-应用', // 业务栏目-描述
  'business_description': '公共部分能源云应用' // 业务描述
},
{
  'route_uuid': '317c2a91-6015-4ea1-ba99-ca03da084a08', // 路由唯一标识
  'trackevent_path': '/policy', // 链接路径
  'trackevent_app': 'app.information', // 模块名
  'module_code': 'information part', // 业务模块编码
  'module_description': '找政策', // 业务模块描述
  'cloumn_code': 'information_part', // 业务栏目-编码
  'cloumn_description': '信息专区-找政策', // 业务栏目-描述
  'business_description': '信息专区找政策' // 业务描述
},
{
  'route_uuid': 'f27c4027-e28e-4da2-97d9-a5938127e336', // 路由唯一标识
  'trackevent_path': '/policy/detail', // 链接路径
  'trackevent_app': 'app.information', // 模块名
  'module_code': 'information part', // 业务模块编码
  'module_description': '政策详情', // 业务模块描述
  'cloumn_code': 'information_detail', // 业务栏目-编码
  'cloumn_description': '信息专区-找政策-政策详情', // 业务栏目-描述
  'business_description': '信息专区找政策政策详情' // 业务描述
},
{
  'route_uuid': '435e3016-90e3-4160-b198-98a417984936', // 路由唯一标识
  'trackevent_path': '/policy/more', // 链接路径
  'trackevent_app': 'app.information', // 模块名
  'module_code': 'information part', // 业务模块编码
  'module_description': '政策图解', // 业务模块描述
  'cloumn_code': 'information_img', // 业务栏目-编码
  'cloumn_description': '信息专区-找政策-政策图解', // 业务栏目-描述
  'business_description': '信息专区找政策政策图解' // 业务描述
},
{
  'route_uuid': '2d602e4b-d22c-4567-9629-1a0e8e1e2147', // 路由唯一标识
  'trackevent_path': '/policy/search', // 链接路径
  'trackevent_app': 'app.information', // 模块名
  'module_code': 'information part', // 业务模块编码
  'module_description': '政策图解', // 业务模块描述
  'cloumn_code': 'information_search', // 业务栏目-编码
  'cloumn_description': '信息专区-找政策-政策动态 -搜索', // 业务栏目-描述
  'business_description': '信息专区找政策政政策动态搜索' // 业务描述
},
{
  'route_uuid': 'ed1c958b-f733-4c51-9ca4-2103125715c5', // 路由唯一标识
  'trackevent_path': '/policy/more', // 链接路径
  'trackevent_app': 'app.information', // 模块名
  'module_code': 'information part', // 业务模块编码
  'module_description': '政策图解', // 业务模块描述
  'cloumn_code': 'information_more', // 业务栏目-编码
  'cloumn_description': '信息专区-找政策-政策动态-更多', // 业务栏目-描述
  'business_description': '信息专区找政策政政策动态更多' // 业务描述
},
];

```
