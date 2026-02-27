/**
 * Created by nan on 2021/12/17
 */
Ext.Loader.syncRequire(['CGP.language.store.LanguageStore',])
Ext.define('CGP.multilanguage.view.MultiLanguagePanel', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.multilanguagepanel',
    objectId: null,
    objectClazz: null,
    multiLanguageRequire: null,//多语言配置要求,
    webType: 'CGP',//不同环境里面调用的接口不同
    addConfig: function (language, data) {
        var me = this;
        var webType = me.webType;
        var items = [];
        var attributeNames = me.multiLanguageRequire.attributeNames;
        for (var i = 0; i < attributeNames.length; i++) {
            var item = attributeNames[i];
            var fieldLabel = i18n.getKey(attributeNames[i]) + ` (${attributeNames[i]})`;
            var value = null;
            if (data && data[attributeNames[i]]) {
                value = data[attributeNames[i]];
            }
            if (item.indexOf('rtObject.objectJSON.') != -1) {
                var str = item.split('.').pop();
                fieldLabel = i18n.getKey(str) + ` (${str})`;
                value = JSGetObjectValueByPath(data, item);
            }
            items.push({
                fieldLabel: fieldLabel,
                itemId: attributeNames[i],
                name: attributeNames[i],
                value: value
            });
        }
        var fieldset = {
            xtype: 'uxfieldset',
            title: "<font style= 'font-size:15px;color:green;font-weight: bold'>" + i18n.getKey(language.name) + '(' + i18n.getKey(language.code.code) + ')</font>',
            collapsible: true,
            border: '1 0 0 0 ',
            language: language,
            objectId: me.objectId,
            recordId: data ? data._id : null,
            objectClazz: me.objectClazz,
            collapsed: false,
            layout: {
                type: 'table',
                columns: 2
            },
            name: 'result',
            margin: '5 25 5 25',
            legendItemConfig: {
                disabledBtn: {
                    hidden: true,
                    disabled: true,
                },
                deleteBtn: {
                    hidden: false,
                    disabled: false,
                    handler: function (btn) {
                        Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                            if (selector == 'yes') {
                                //触发修改事件
                                console.log(btn)
                                var fieldset = btn.ownerCt.ownerCt;
                                var container = fieldset.ownerCt;
                                container.remove(fieldset);
                                if (fieldset.recordId) {
                                    var controller = Ext.create('CGP.multilanguage.controller.Controller');
                                    controller.deleteConfig(fieldset.recordId, webType);
                                }
                            }
                        })
                    }
                }
            },
            defaults: {
                xtype: 'textfield',
                width: 350,
                margin: '5 25 5 25',
            },
            items: items,
            diyGetValue: function () {
                var me = this;
                var data = me.getValue();
                JSClearNullValue(data);
                for (var key in data) {
                    if (key.indexOf('rtObject.objectJSON.') != -1) {
                        JSSetObjectValueByPath(data, key, data[key]);
                        delete data[key];
                    }
                }
                var result = Ext.Object.merge({
                    objectId: me.objectId,
                    language: me.language,
                    languageCode: me.language.code.code,
                    objectClazz: me.objectClazz
                }, data);
                result._id = me.recordId ? Number(me.recordId) : null;
                return result;
            }
        };
        me.add(fieldset);
    },
    initComponent: function () {
        var me = this;
        var webType = me.webType;
        me.controller = Ext.create('CGP.multilanguage.controller.Controller');
        var languageStore = Ext.create('CGP.language.store.LanguageStore', {
            //筛掉已经添加过的语言
            listeners: {
                beforeload: function () {
                    var store = this;
                    var excludeIds = [];
                    for (var i = 0; i < me.items.items.length; i++) {
                        var item = me.items.items[i];
                        excludeIds.push(item.language.id);
                    }
                    store.proxy.extraParams = {
                        filter: Ext.JSON.encode([{
                            name: 'excludeIds',
                            type: 'number',
                            value: '[' + excludeIds.toString() + ']'
                        }])
                    }
                }
            }
        });
        me.tbar = {
            xtype: 'uxedittoolbar',
            btnSave: {
                hidden: false, handler: function (btn) {
                    var panel = btn.ownerCt.ownerCt;
                    var count = 0;
                    if (panel.items.items.length > 0) {
                        panel.el.mask();
                        for (var i = 0; i < panel.items.items.length; i++) {
                            var item = panel.items.items[i];
                            var data = item.diyGetValue();
                            var result = panel.controller.saveConfig(data, item, webType);
                            if (result) {
                                count++;
                            }
                            if (count == panel.items.items.length) {
                                Ext.Msg.alert(i18n.getKey('prompt'), '保存成功');
                            }
                        }
                        panel.el.unmask();
                    } else {
                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('请添加多语言配置'));
                    }

                }
            },
            btnReset: {
                hidden: false,
                text: i18n.getKey('add'),
                iconCls: 'icon_add',
                handler: function (btn) {
                    var panel = btn.ownerCt.ownerCt;
                    var win = Ext.create('Ext.window.Window', {
                        modal: true,
                        constrain: true,
                        title: i18n.getKey('select') + i18n.getKey('language'),
                        layout: {
                            type: 'vbox',
                            align: 'center',
                            pack: 'center'
                        },
                        items: [{
                            name: 'language',
                            xtype: 'gridcombo',
                            margin: '5 25 5 25',
                            fieldLabel: i18n.getKey('language'),
                            allowBlank: false,
                            itemId: 'language',
                            displayField: 'name',
                            valueField: 'id',
                            store: languageStore,
                            matchFieldWidth: false,
                            editable: false,
                            valueType: 'recordData',
                            gridCfg: {
                                height: 350,
                                width: 600,
                                columns: [
                                    {
                                        text: i18n.getKey('id'),
                                        dataIndex: 'id',
                                    }, {
                                        text: i18n.getKey('name'),
                                        dataIndex: 'name',
                                    }, {
                                        text: i18n.getKey('locale'),
                                        dataIndex: 'locale',
                                        renderer: function (v) {
                                            if (v) {
                                                return v.name + '(' + v.code + ')';
                                            }
                                        }
                                    }, {
                                        text: i18n.getKey('code'),
                                        dataIndex: 'code',
                                        flex: 1,
                                        renderer: function (v) {
                                            return v.code;
                                        }
                                    }],
                                bbar: {
                                    xtype: 'pagingtoolbar',
                                    store: languageStore,
                                }
                            }
                        }],
                        bbar: {
                            xtype: 'bottomtoolbar',
                            saveBtnCfg: {
                                handler: function (btn) {
                                    var win = btn.ownerCt.ownerCt;
                                    var languageField = win.getComponent('language');
                                    if (languageField.isValid()) {
                                        var language = languageField.getArrayValue();
                                        panel.addConfig(language)
                                        win.close();
                                    }
                                }
                            }
                        }
                    });
                    win.show();
                }
            },
            btnCreate: {
                hidden: true,
            },
            btnCopy: {
                hidden: true,
            },
            btnGrid: {
                iconCls: 'icon_refresh',
                hidden: false,
                text: i18n.getKey('refresh'),
                handler: function () {
                    var me = this;
                    me.ownerCt.ownerCt.refreshData();
                }
            },
            btnConfig: {
                hidden: true,
            },
            btnMultiLanguage: {
                hidden: true,
                disabled: true,
            },
            msgDisplay: {
                hidden: false,
                value: '<font color="red" style="font-weight: bold">这里显示字段为qpson多语言配置中,为当前类配置的字段;要添加字段,需修改对应多语言配置</font>'
            },
            hiddenButtons: ['create', 'copy', 'save', 'reset', 'grid', 'config', 'help', 'message']
        };
        me.callParent(arguments);
    },
    refreshData: function () {
        var me = this;
        var webType = me.webType;
        JSSetLoading(true);
        Ext.create('CGP.multilanguage.store.ObjectMultilingualStore', {
            url: Ext.clone(me.controller.mapping[me.webType].objectMultilingConfigs),
            params: {
                filter: Ext.JSON.encode([{
                    name: 'objectId',
                    type: 'string',
                    value: me.objectId
                }])
            },
            listeners: {
                load: function (store, records) {
                    me.removeAll();
                    if (records.length > 0) {
                        me.suspendLayouts();
                        for (var i = 0; i < records.length; i++) {
                            var item = records[i];
                            me.addConfig(item.raw.language, item.raw);
                        }
                        me.resumeLayouts();
                        me.doLayout();
                    }
                    JSSetLoading(false);
                }
            }
        })
    },
    listeners: {
        afterrender: function () {
            var me = this;
            me.refreshData();
        }
    }
})