/**
 * Created by nan on 2020/7/10.
 * 大版的容器
 */
Ext.Loader.syncRequire([
    'CGP.common.valueExV3.ComboValueExField'
])
Ext.define('CGP.compose.jobconfig.view.jobimpressionconfig.view.ImpressionFieldSet', {
    requires: [
        'CGP.compose.jobconfig.view.jobimpressionconfig.view.SheetFieldSet'
    ],
    width: '90%',
    hadDeleteCmp: true,
    hadEditCmp: true,
    deleteCmp: null,
    data: null,//配置数据
    tipText: null,//提示文本
    collapsed: false,//初始时收缩状态
    clazz: null,//该fieldSet内容的clazz
    addNewConfigContainer: null,
    title: i18n.getKey('condition'),
    _id: null,
    name: null,
    extend: 'Ext.form.FieldSet',
    alias: 'widget.impressionfieldset',
    collapsible: true,
    header: false,
    autoScroll: true,
    margin: '10 50 50 50',
    style: {
        padding: '10 25 10 25',
        borderRadius: '8px'
    },
    defaults: {
        width: '100%'
    },
    layout: {
        type: 'vbox'
    },
    //创建保存滚动条位置的属性
    scrollData: {
        left: 0,
        top: 0
    },
    listeners: {
        afterrender: function (fieldSet) {
            var me = this;
            //代理监听内部body的滚动条事件
            me.relayEvents(me.body.el, ['scroll']);
            if (fieldSet.hadDeleteCmp) {
                fieldSet.legend.add(fieldSet.createDeleteCmp());
            }
            if (fieldSet.hadEditCmp) {
                fieldSet.legend.add(fieldSet.createEditCmp());
            }
            fieldSet.legend.add(fieldSet.createCopyCmp());
            fieldSet.add([me.addNewConfigContainer]);
            if (fieldSet.data) {
                me.setValue(fieldSet.data);
            }
        },
        expand: function (fieldset) {
            var form = fieldset.ownerCt;
            //form.mask=form.setLoading();
            for (var i = 0; i < form.items.items.length; i++) {
                var item = form.items.items[i];
                if (item != fieldset) {
                    item.collapse();
                }
            }
        },
        afterLayout: function () {
            var me = this;
            me.body.setScrollTop(me.scrollData.top);
        },
        scroll: function () {
            var me = this;
            me.scrollData = me.body.getScroll();
        }
    },
    constructor: function (config) {
        var me = this;
        if (config) {
            var title = '大版模板：' + i18n.getKey(config.title) + '；' +
                ' 排列次序:' + config.sortOrder + '；' +
                ' 类型：' + config.type + '；';

            config.title = "<font size='2' style= ' color:green;font-weight: bold'>" + title + '</font>';
            if (config?.data?._id) {
                config.title += "<font size='2' style= 'color:red;font-weight: bold'>" + '配置Id：' + config.data._id + '</font>';
            }
        }
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.controller.Controller');
        //声明要添加的事件，scroll事件是仅在容器的body上的事件
        me.addEvents({
            "scroll": true//监听滚动条事件
        });
        if (Ext.isEmpty(me.items)) {
            me.items = [];
        }
        me.addNewConfigContainer = Ext.widget('container', {
            width: '100%',
            height: 50,
            itemId: 'addNewConfigContainer',
            sheetFieldSet: me,
            margin: '10 30 20 30',
            layout: {
                type: 'vbox',
                align: 'center',
                pack: 'center'
            },
            border: false,
            style: {
                borderRadius: '8px',
                borderColor: '#b5b8c8',
                borderStyle: 'solid',
                borderWidth: '1px'
            },
            isValid: function () {
                var me = this;
                var isValid = true;
                return isValid;
            },
            items: [
                {
                    xtype: 'button',
                    text: '添加sheet模板配置',
                    tooltip: '添加sheet模板配置',
                    iconCls: 'icon_add',
                    ui: 'default-toolbar-small',
                    handler: function (btn) {
                        var container = btn.ownerCt;
                        var impressionFieldSet = container.sheetFieldSet;
                        controller.sheetTypeWind(impressionFieldSet);
                    }
                }
            ]
        });
        me.callParent();

    },
    isValid: function () {
        var me = this;
        var isValid = true;
        if (!me.allowBlank && me.items.items.length < 2) {
            return false;
        }
        for (var i = 0; i < me.items.items.length; i++) {
            var item = me.items.items[i];
            if (item.rendered) {
                if (item.isValid() == false) {
                    isValid = false;
                    item.expand();
                    break;
                }
            }
        }
        return isValid;
    },
    getFieldLabel: function () {
        return this.name;
    },
    getErrors: function () {
        return '该配置必须完备'
    },
    addNewConfig: function (sheetType, data) {
        var me = this;
        var sheetfieldset = me.insert(me.items.items.length - 1, {
            xtype: 'sheetfieldset',
            minHeight: 150,
            data: data,//渲染后赋值
            type: data?.type || '待定',
            sortOrder: data?.sortOrder || me.items.items.length,
            name: data?.name || ('sheet模板' + me.items.items.length),
            title: data?.name || ('sheet模板' + me.items.items.length),
            collapsed: true,//初始时收缩状态
            collapsible: true,
            sheetType: sheetType
        });
        return sheetfieldset;
    },
    getValue: function () {
        var me = this;
        var result = [];
        if (me.rendered == false) {
            return me.data;
        }
        me.items.items.forEach(function (item) {
            if (item.itemId != 'addNewConfigContainer') {
                var sheetData = item.getValue();
                if (sheetData) {
                    result.push(sheetData);
                }
            }
        });
        result.sort(function (a, b) {
            return a.sortOrder - b.sortOrder;
        });
        return {
            sheets: result.map(function (item, index) {
                item.sortOrder = index + 1;
                return item;
            }),
            clazz: 'com.qpp.impression.domain.template.ImpressionTemplateConfig',
            _id: me._id,
            name: me.name,
            condition: me.condition,
            sortOrder: me.sortOrder,
            type: me.type
        };
    },
    setValue: function (data) {
        var me = this;
        me._id = data._id;
        me.name = data.name;
        for (var i = 0; i < data.sheets.length; i++) {
            var sheetData = data.sheets[i];
            var sheetFieldSet = me.addNewConfig(sheetData.clazz.substr(sheetData.clazz.lastIndexOf('.') + 1), sheetData);

        }
    },
    createDeleteCmp: function () {
        var me = this;
        me.deleteCmp = Ext.widget({
            xtype: 'button',
            margin: '-2 5 0 5',
            tooltip: '删除配置',
            componentCls: 'btnOnlyIcon',
            icon: path + 'ClientLibs/extjs/resources/themes/images/shared/fam/remove.png',
            handler: function (btn) {
                Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                    if (selector == 'yes') {
                        //触发修改事件
                        var container = me.ownerCt;
                        container.remove(me);
                        var impressionSelectExpression = container.getDockedItems('toolbar[dock="top"]')[0].getComponent('impressionSelectExpression');
                        var testImpressionSelectExpression = container.getDockedItems('toolbar[dock="top"]')[0].getComponent('testImpressionSelectExpression');
                        if (container.items.items.length > 1 && container.ownerCt.selectionMode == 'SINGLE') {
                            //当选择模式为多选一时，且配置了多个大版，需要配置选版表达式
                            impressionSelectExpression.show();
                            testImpressionSelectExpression.show();
                        } else {
                            impressionSelectExpression.hide();
                            testImpressionSelectExpression.hide();
                        }
                    } else {

                    }
                })
            }
        });
        return me.deleteCmp;
    },
    createEditCmp: function () {
        var me = this;
        me.editCmp = Ext.widget({
            xtype: 'button',
            margin: '-2 5 0 0',
            tooltip: '修改大版基础信息',
            componentCls: 'btnOnlyIcon',
            iconCls: 'icon_edit',
            handler: function (btn) {
                var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.controller.Controller');
                controller.setImpressionBaseInfo(me);
            }
        })
        return me.editCmp;
    },
    createCopyCmp: function () {
        var me = this;
        me.copyCmp = Ext.widget({
            xtype: 'button',
            margin: '-2 5 0 5',
            tooltip: i18n.getKey('copy') + 'Impression配置',
            componentCls: 'btnOnlyIcon',
            icon: path + 'ClientLibs/extjs/resources/themes/images/shared/fam/page_copy.png',
            handler: function (btn) {
                var container = me.ownerCt;
                me.data.name = 'copy_' + me.data.name;
                me.data._id = null;
                if (me.data.sheets && me.data.sheets.length > 0) {
                    me.data.sheets.forEach(function (el, i) {
                        el._id = null;
                    })
                }
                var data = me.data;
                container.insert(container.items.items.length, {
                    xtype: 'impressionfieldset',
                    hadHelpCmp: true,
                    type: data ? data.type : '待定',
                    sortOrder: data ? data.sortOrder : container.items.items.length,
                    name: data ? data.name : ('大版' + container.items.items.length),
                    title: data ? data.name : ('大版' + container.items.items.length),
                    minHeight: 150,
                    width: 1400,
                    data: data,
                    collapsed: true,//初始时收缩状态
                    items: []
                });
                var controller = Ext.create('CGP.compose.jobconfig.view.jobimpressionconfig.controller.Controller');
                controller.showSelectExpression(container, container.ownerCt.selectionMode);
            }
        });
        return me.copyCmp;
    }
})
