/**
 * @Description: key-value的显示组件;
 * rowCount指定显示的多少行
 * 超出后显示查看全部按钮
 * 继承Ext.view.View，
 * @author nan
 * @date 2023/9/14
 *
 * {
 *                             xtype: 'key_value_display_view',
 *                             width: 250,
 *                             rowCount: 3,
 *                             colCount: 3,
 *                             itemSelector: 'a[itemId="viewItem"]',//item的标识选择器跟自定义的组件显示内容的itemId一致
 *                             initData: value.map(function (item) {
 *                                 return {
 *                                     value: item,
 *                                     display: item
 *                                 };
 *                             }),
 *                             listeners: {
 *                                 itemclick: function (view, record) {
 *                                     var value = record.get('value');
 *                                     console.log(value);
 *                                     JSOpen({
 *                                         id: 'pageconfigpage',
 *                                         url: path + 'partials/compose/pageconfig/main.html?_id=' + value,
 *                                         title: i18n.getKey('pageConfig'),
 *                                         refresh: true
 *                                     });
 *                                 }
 *                             },
 *                             gridCfg: {
 *                                 columns: [
 *                                     {
 *                                         xtype: 'rownumberer'
 *                                     },
 *                                     {
 *                                         xtype: 'atagcolumn',
 *                                         dataIndex: 'value',
 *                                         text: i18n.getKey('page'),
 *                                         flex: 2,
 *                                         clickHandler: function (value) {
 *                                             JSOpen({
 *                                                 id: 'pageconfigpage',
 *                                                 url: path + 'partials/compose/pageconfig/main.html?_id=' + value,
 *                                                 title: i18n.getKey('pageConfig'),
 *                                                 refresh: true
 *                                             });
 *                                         }
 *                                     }
 *                                 ]
 *                             },
 *                             getDisplayName: function (data) {
 *                                 var field = Ext.widget('component', {
 *                                     html: '<a itemId="viewItem" class="atag_display">' + data.value + '</a>',
 *                                 });
 *                                 //使用这个方式创建组件，无法设置事件监听
 *                                 var str = Ext.DomHelper.generateMarkup(field.getRenderTree(), []);
 *                                 return '<td style="vertical-align: baseline;">' + str.join('') + '</td>';
 *                             }
 *                         }
 */
Ext.define('Ext.ux.view.KeyValueDisplayView', {
    extend: 'Ext.view.View',
    alias: 'widget.key_value_display_view',
    itemSelector: 'div.view_item',//如果需要使用itemselect事件时，item的标识选择器跟自定义的组件显示内容的itemId一致
    border: false,
    initData: null,//数据源
    rowCount: 1000,//显示的最大行数
    colCount: 1,//显示的列数
    getDisplayName: null,//自定义显示格式
    diyStyle: '',//显示的最外围组件样式
    gridCfg: null,
    /**
     * 直接重写该方法，自定义显示内容
     */
    showContext: function () {
        var me = this;
        var store = me.store;
        Ext.create('Ext.window.Window', {
            title: i18n.getKey('查看详情'),
            modal: true,
            constrain: true,
            maxHeight: 550,
            layout: 'fit',
            items: [Ext.Object.merge({
                xtype: 'grid',
                header: false,
                minHeight: 250,
                width: 400,
                store: store,
                columns: [
                    {
                        xtype: 'rownumberer'
                    },
                    {
                        text: i18n.getKey('属性名'),
                        dataIndex: 'display',
                        flex: 1
                    },
                    {
                        dataIndex: 'value',
                        text: i18n.getKey('值'),
                        flex: 2
                    }
                ]
            }, me.gridCfg)]
        }).show(null, function () {
            var win = this;
            setTimeout(function () {
                win.center();
            }, 100);
        });
    },
    /**
     * 构建显示的内容
     * 按照 从上到下，从左到右排布
     * @param values
     * @returns {string}
     */
    buildList: function (values) {
        var me = this;

        // row * col =15 9
        var colCount = me.colCount;
        var rowCount = me.rowCount;
        var result = '';
        var arr = [];
        for (var i = 0; i < colCount; i++) {
            arr.push([]);
        }
        //确定每列最多几个
        var maxRow = Math.ceil(values.length / colCount);

        for (var i = 0; i < values.length; i++) {
            arr[Math.floor(i / maxRow)].push(values[i]);

        }
        for (var i = 0; i < colCount; i++) {
            var str = new Ext.XTemplate(
                '<table>',
                '<tpl for=".">',
                '<tpl if="' + rowCount + '&gt;=xindex">',
                '<tr class="x-form-item-input-row">',
                '{[this.getDisplayName(values)]}',
                '</tr>',
                '</tpl>',
                '</tpl>',
                '</table>',
                {
                    getDisplayName: me.getDisplayName
                }).apply(arr[i]);
            result += str;
        }
        return result;
    },
    initComponent: function () {
        var me = this;
        me.getDisplayName = me.getDisplayName || function (data) {
            var str = '<td style="text-align:right">' + data.display + ' : </td>' +
                '<td style="white-space:normal;">' + data.value + '</td>';
            return str;
        };
        me.store = me.store || Ext.create('Ext.data.Store', {
            xtype: 'store',
            fields: ['display', 'value'],
            data: me.initData || []
        });
        me.componentUUId = JSGetUUID();
        //需要显示按钮时候,添加全局方法
        if (me.store.getCount() >= (me.rowCount * me.colCount)) {
            window[me.componentUUId] = function () {
                me.showContext();
            };
        }
        me.tpl = [
            `<div style="display: flex;flex-direction: row;justify-content: center;${me.diyStyle}">`,
            '{[this.getList(values)]}',
            '</div>',
            '<tpl  if="values.length &gt;=' + (me.rowCount * me.colCount) + '">',
            '<div style="text-align: center;"><a href="#" style="color: blue;"onclick="window[\'' + me.componentUUId + '\']()">查看更多</a></div>',
            '</tpl>',
            {
                getList: function (values) {
                    var view = this.owner;
                    return view.buildList(values);
                }
            },
        ];
        this.callParent(arguments);
    }
})