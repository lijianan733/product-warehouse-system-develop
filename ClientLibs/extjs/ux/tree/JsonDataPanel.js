/**
 * @Description:
 * @author nan
 * @date 2024/3/13
 */
Ext.define('Ext.ux.tree.JsonDataPanel', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.json_data_panel',
    layout: 'fit',
    rawData: {},
    showValue: false,//默认只显示key
    editable: false,//显示的value和key字段是否可以编辑
    jsonTreePanelConfig: {
        keyColumnConfig: {},//key列的配置
        valueColumnConfig: {}//value列的配置
    },
    readOnly: false,
    isHiddenRawDateForm: false,//是否可以隐藏原始数据的form
    isHiddenCurrentDataFro: false,//是否隐藏当前配置数据的from
    currentDateForm: null,//记录当前数据的Form,
    rawDateForm: null,//源数据form,第一次加载的数据
    jsonTreePanel: null,//显示json数据的treePanel
    getValue: function () {
        var me = this;
        return me.jsonTreePanel.getValue();
    },
    /**
     * 校验json数据是否正确
     */
    isValid: function () {
        var me = this;
        var textarea = me.query('[itemId=rawJsonData]')[0];
        try {
            Ext.JSON.decode(textarea?.getValue()||{});
            return true;
        } catch (e) {
            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('illlegal json'));
            return false;
        }
    },
    initComponent: function () {
        var me = this;
        me.jsonTreePanelConfig = Ext.Object.merge(me.jsonTreePanelConfig, {
            showValue: me.showValue,//默认只显示key
            editable: me.editable//字段是否可以编辑
        })
        Ext.define('currentDataFrom', {
            extend: 'Ext.form.Panel',
            textarea: {},
            constructor: function (config) {
                var me = this;
                me.addEvents(['storeupdate', 'storeremove', 'storeadd']);//使用事件的转接-relayEvent时，要为更据第三参数组合成的事件名，注册事件
                var rootNode = config.store.getRootNode();
                var returnJson = {};
                var rawDate = JSTreeNodeToJson(rootNode, returnJson);
                me.items = me.textarea = Ext.widget('textarea',
                    {
                        itemId: 'rawJsonData',
                        readOnly: config.readOnly,
                        checkChangeBuffer: 200,//1秒检查一次改变
                        value: JSON.stringify(rawDate, null, "\t"),
                        listeners: {
                            change: function (view, newValue, oldValue) {
                                try {
                                    var json = JSON.parse(newValue);
                                    var currentDateForm = view.ownerCt;
                                    var tab = currentDateForm.ownerCt;
                                    var jsonToTreePanel = tab.getComponent('jsonToTreePanel');
                                    var rootNode = jsonToTreePanel.store.getRootNode();
                                    var rawDateFormTreeValue = JSJsonToTree(json)//textarea
                                    rootNode.removeAll();
                                    rootNode.appendChild(rawDateFormTreeValue.children);
                                } catch (e) {
                                    /*
                                                                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('illlegal json'));
                                    */
                                    return;
                                }
                            }
                        }
                    });
                me.listeners = {
                    beforedeactivate: function () {
                        var me = this;
                        var textareaValue = me.textarea.getValue();
                        try {
                            var json = JSON.parse(textareaValue);

                        } catch (e) {
                            /*
                                                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('illlegal json'));
                            */
                            return false;
                        }
                    }
                }
                me.callParent(arguments);
            }
        });
        var rawData = me.rawData || {};//源数据
        var valueString = JSON.stringify(rawData, null, "\t");//格式化的源数据
        var treeData = JSJsonToTree(rawData, 'data');//转换成tree的源数据
        var store = Ext.create('Ext.data.TreeStore', {
            autoLoad: true,
            autoSync: true,
            fields: [
                'text', 'value', 'type', 'id', 'valueType'
            ],
            root: {
                expanded: true,
                children: treeData.children
            }
        });
        var tab = Ext.create('Ext.tab.Panel', {
            layout: 'fit',
            itemId: 'tabPanel',
            listeners: { //在切换选项卡时，把修改后的数据展现到对应的选项卡中，注意如何取消掉组件上的监听
                tabchange: function (tabPanel, newCard, oldCard, eOpts) {
                    var jsonToTreePanel = tabPanel.getComponent('jsonToTreePanel');
                    var rawDateForm = tabPanel.getComponent('currentDateForm');
                    var textarea = rawDateForm.items.items[0];
                    var rootNode = jsonToTreePanel.store.getRootNode();
                    var jsonToTreePanelValue = JSTreeNodeToJson(rootNode);//jsonToTreePanel
                    var rawDateFormJsonValue = JSON.parse(textarea.getValue());//textarea
                    var rawDateFormTreeValue = JSJsonToTree(rawDateFormJsonValue)//textarea
                    if (textarea.isDirty() && newCard.itemId == 'jsonToTreePanel') {
                        rootNode.removeAll();
                        rootNode.appendChild(rawDateFormTreeValue.children);
                    }
                    if (newCard.itemId == 'currentDateForm') {
                        textarea.setValue(JSON.stringify(jsonToTreePanelValue, null, "\t"));
                    }
                }
            }
        });
        me.jsonTreePanel = Ext.create('Ext.ux.tree.JsonTreePanel', Ext.Object.merge({
            store: store,
            readOnly: me.readOnly,
            editable: me.editable
        }, me.jsonTreePanelConfig));
        var form = Ext.create('Ext.form.Panel', {
            autoScroll: true,
            store: store,
            itemId: 'jsonToTreePanel',
            title: i18n.getKey('tree格式'),
            layout: 'fit',
            items: [
                {
                    xtype: 'fieldset',
                    margin: '10 0 10 0',
                    border: '0 0 0 0 ',
                    layout: 'fit',
                    defaultType: 'displayfield',
                    items: [me.jsonTreePanel]
                }
            ]
        });
        var form2 = me.rawDateForm = Ext.create('Ext.form.Panel', {
            itemId: 'rawDateForm',
            title: i18n.getKey('原Json数据'),
            layout: 'fit',
            hidden: me.isHiddenRawDateForm,
            items: [
                {
                    xtype: 'textarea',
                    value: valueString
                }
            ]
        });
        var rootNode = store.getRootNode();
        var returnJson = {};
        var rawDate = JSTreeNodeToJson(rootNode, returnJson).context;
        var form3 = me.currentDateForm = Ext.create('currentDataFrom', {
            title: i18n.getKey('当前Json数据'),
            store: store,
            itemId: 'currentDateForm',
            rootNode: store.getRootNode(),
            layout: 'fit',
            readOnly: me.readOnly,
            hidden: me.isHiddenCurrentDataFrom,
            tbar: [
                {
                    xtype: 'button',
                    itemId: "copy",
                    text: i18n.getKey('copy'),
                    iconCls: 'icon_copy',
                    handler: function (btn) {
                        const range = document.createRange();
                        var me = btn.ownerCt.ownerCt.ownerCt.ownerCt;
                        var tabPanel = me.getComponent('tabPanel');
                        var dom = tabPanel.el.query('textarea')[0]; //拿到包裹文字的那一段容器
                        const selection = window.getSelection();  //创建 selection对象
                        range.selectNode(dom); //获取复制内容的 id 选择器
                        if (selection.rangeCount > 0) selection.removeAllRanges(); //如果页面已经有选取了的话，会自动删除这个选区，没有选区的话，会把这个选取加入选区
                        selection.addRange(range); //将range对象添加到selection选区当中，会高亮文本块
                        document.execCommand('copy'); //复制选中的文字到剪贴板
                        Ext.Msg.alert(i18n.getKey('prompt'), '复制成功');
                    }
                }
            ],
        });
        tab.add([form, form2, form3]);
        me.items = tab;
        me.callParent(arguments);
    }
})
