/**
 * @author xiu
 * @date 2024/7/30
 */
Ext.define('Ext.ux.form.field.CreateTitleItem', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.createTitleItem',
    title: '创建标题',
    layout: 'fit',
    tbarCfg: {
        permanentButtons: {
            hiddenButtons: [],
            btnGet: {},
            btnSet: {},
            btnAdd: {},
            btnClear: {},
            btnCancel: {},
        },
        extraButtons: [],
        itemTypeGather: {
            common: {},
        }
    },
    containerCfg: {},
    isValid: function () {
        var me = this,
            container = me.getComponent('container');
        return container.isValid();
    },
    createContainerItem: function (itemType, data) {
        var me = this,
            id = 'container' + JSGetUUID(),
            {tbarCfg} = me,
            {itemTypeGather} = tbarCfg,
            itemConfig = itemTypeGather[itemType] || {},
            commonCfg = itemTypeGather['common'] || {},
            container = me.getComponent('container');

        container.add(Ext.Object.merge({
            xtype: 'uxfieldset',
            width: 500,
            name: id,
            itemId: id,
            title: JSCreateFont('green', true, '子组件'),
            collapsible: true,
            autoScroll: true,
            defaults: {
                width: 300,
                margin: '10 25 10 25',
            },
            isValid: function () {
                var me = this,
                    items = me.items.items;

                return items.every(item => {
                    return item.isValid ? item.isValid() : true;
                })
            },
            diySetValue: function (data) {
                var me = this,
                    items = me.items.items;
                items.forEach(item => {
                    var {name} = item;
                    item.diySetValue ? item.diySetValue(data[name]) : item.setValue(data[name]);
                })
            },
            diyGetValue: function () {
                var me = this,
                    items = me.items.items,
                    result = {};
                items.forEach(item => {
                    var {name} = item;
                    result[name] = item.diyGetValue ? item.diyGetValue() : item.getValue();
                })
                return result;
            },
            legendItemConfig: {
                disabledBtn: {
                    hidden: true,
                    disabled: true,
                    isUsable: true,//初始化时，是否是禁用
                },
                deleteBtn: {
                    hidden: false,
                    disabled: false,
                },
            },
            items: [
                {
                    xtype: 'textfield',
                    name: 'title',
                    fieldLabel: '标题',
                    width: 300,
                    margin: '10 25 10 25',
                    allowBlank: false,
                },
                {
                    xtype: 'textfield',
                    name: 'title1',
                    fieldLabel: '标题',
                    width: 300,
                    margin: '10 25 10 25',
                    allowBlank: false,
                }
            ],
            listeners: {
                afterrender: function (container) {
                    data && container.diySetValue(data);
                }
            }
        }, itemConfig, commonCfg))
    },
    diyGetValue: function () {
        var me = this,
            container = me.getComponent('container');
        return container.diyGetValue();
    },
    diySetValue: function (data) {
        var me = this,
            container = me.getComponent('container');
        container.diySetValue(data);
    },
    initComponent: function () {
        var me = this,
            {title, tbarCfg, containerCfg} = me,
            {permanentButtons,extraButtons} = tbarCfg,
            {
                btnAdd,
                btnGet,
                btnSet,
                btnClear,
                btnCancel,
                hiddenButtons,
            } = permanentButtons;

        me.items = [
            {
                xtype: 'toolbar',
                bodyStyle: 'border-color:white;',
                color: 'black',
                width: '100%',
                height: 50,
                border: '0 0 1 0',
                itemId: 'filters',
                isFormField: false,
                setVisibleButtonsFn: function (hiddenArray) {
                    var me = this;
                    hiddenArray?.forEach(item => {
                        var btn = me.getComponent(item);
                        btn.setVisible(false);
                    })
                },
                isValid: function () {
                    return true
                },
                getName: function () {
                    var me = this;
                    return me?.name;
                },
                validate: function () {
                    var me = this;
                    return me.isValid();
                },
                getErrors: function () {
                    return '不允许为空';
                },
                clearInfo: function () {
                    var me = this;
                    const items = me.items.items;
                    items.forEach(item => {
                        item.removeAll();
                    })
                },
                getFieldLabel: function (comp) {
                    var me = this;
                    return me?.title;
                },
                defaults: {
                    margin: '0 0 0 8',
                },
                items: Ext.Array.merge([
                    Ext.Object.merge({
                        xtype: 'button',
                        itemId: 'spread',
                        iconCls: 'icon_pack',
                        componentCls: 'btnOnlyIcon',
                        count: true,
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt,
                                container = form.getComponent('container');

                            container.setVisible(btn.count);
                            container.setDisabled(!btn.count);
                            btn.setIconCls(btn.count ? 'icon_spread' : 'icon_pack');
                            btn.count = !btn.count;
                        }
                    }, btnCancel),
                    {
                        xtype: 'displayfield',
                        fieldLabel: false,
                        value: "<font style= ' color:green;font-weight: bold'>" + i18n.getKey(title) + '</font>',
                        margin: '0 10 0 5',
                    },
                    Ext.Object.merge({
                        xtype: 'button',
                        itemId: 'add',
                        text: i18n.getKey('add'),
                        iconCls: 'icon_add',
                        setSpreadStyle: function () {
                            var me = this,
                                tools = me.ownerCt,
                                spread = tools.getComponent('spread'),
                                {count} = spread;

                            count && spread.handler(spread);
                        },
                        menu: [
                            {
                                itemId: 'fixedDescriptionPageConfig',
                                text: i18n.getKey('固定模板配置'),
                                handler: function (btn) {
                                    var button = btn.ownerCt.ownerButton,
                                        fieldContainer = button.ownerCt.ownerCt;

                                    fieldContainer.createContainerItem();
                                }
                            },
                        ]
                    }, btnAdd),
                    Ext.Object.merge({
                        xtype: 'button',
                        itemId: 'clear',
                        text: i18n.getKey('清空'),
                        iconCls: 'icon_clear',
                        width: 80,
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt,
                                container = form.getComponent('container');

                            Ext.Msg.confirm(i18n.getKey('prompt'), '是否清空所有内容?', function (selector) {
                                if (selector === 'yes') {
                                    container.removeAll();
                                }
                            })
                        }
                    }, btnClear),
                    Ext.Object.merge({
                        xtype: 'button',
                        itemId: 'get',
                        text: i18n.getKey('get'),
                        iconCls: 'icon_import',
                        width: 80,
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            console.log(form.diyGetValue());
                            return form.diyGetValue();
                        }
                    }, btnGet),
                    Ext.Object.merge({
                        xtype: 'button',
                        itemId: 'set',
                        text: i18n.getKey('set'),
                        iconCls: 'icon_export',
                        width: 80,
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt,
                                result = [
                                    {
                                        "type": "a",
                                        "name": "1",
                                        "value": "2"
                                    },
                                    {
                                        "type": "b",
                                        "key": "1",
                                        "value": "3"
                                    }
                                ]
                            form.diySetValue(result);
                        }
                    }, btnSet),
                ], extraButtons),
                listeners: {
                    afterrender: function (comp) {
                        comp.setVisibleButtonsFn(hiddenButtons);
                    }
                }
            },

            Ext.Object.merge({
                xtype: 'uxfieldcontainer',
                itemId: 'container',
                name: 'container',
                width: '100%',
                autoScroll: true,
                layout: {
                    type: 'column',
                    columns: 2
                },
                isValid: function () {
                    var me = this,
                        items = me.items.items;

                    return items.every(item => {
                        return item.isValid ? item.isValid() : true;
                    })
                },
                diySetValue: function (data) {
                    var me = this,
                        container = me.ownerCt;

                    data.forEach(item => {
                        var {type} = item;
                        container.createContainerItem(type, item)
                    })
                },
                diyGetValue: function () {
                    var me = this,
                        items = me.items.items,
                        result = [];

                    items.forEach(item => {
                        var value = item.diyGetValue ? item.diyGetValue() : item.getValue();
                        result.push(value);
                    })
                    return result;
                },
                defaults: {
                    margin: '20 25 10 25',
                },
                items: [],
                listeners: {
                    afterrender: function (comp) {
                        var createTitleItem = comp.ownerCt;

                        // createTitleItem.createContainerItem('a')
                    }
                }
            }, me.containerCfg)
        ];
        me.callParent();
    }
})