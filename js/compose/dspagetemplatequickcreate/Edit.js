/**
 * @Description:
 * @author nan
 * @date 2024/7/31
 */
Ext.Loader.syncRequire([
    'CGP.compose.dspagetemplatequickcreate.view.PageFieldset',
    'CGP.compose.dspagetemplatequickcreate.view.SheetFieldset'
])
Ext.onReady(function () {
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var type = JSGetQueryString('type');
    var form = Ext.create('Ext.ux.form.ErrorStrickForm', {
        layout: 'auto',
        defaults: {
            margin: '5 50 5 25'
        },
        fieldDefaults: {},
        itemId: 'form',
        type: type,
        isValidForItems: true,
        tbar: {
            items: [
                {
                    xtype: 'button',
                    text: "保存",
                    iconCls: 'icon_save',
                    handler: function (btn) {
                        var form = btn.ownerCt.ownerCt;
                        if (form.isValid()) {
                            var arr = [];
                            form.items.items.map(function (item, index, items) {
                                if (index != items.length - 1) {
                                    arr.push(item.diyGetValue());
                                }
                            });
                            JSShowJsonData(undefined, '描述信息', {
                                vtype: null,
                                emptyText: '请输入该次快速新建描述信息',
                                allowBlank: false,
                            }, {
                                width: 350,
                                height: 250,
                                bbar: {
                                    xtype: 'bottomtoolbar',
                                    saveBtnCfg: {
                                        handler: function (btn) {
                                            var win = btn.ownerCt.ownerCt;
                                            var textarea = win.getComponent('JSONTextarea');
                                            if (textarea.isValid()) {
                                                var data = textarea.getValue();
                                                console.log();
                                                var controller = Ext.create('CGP.compose.dspagetemplatequickcreate.controller.Controller');
                                                controller.createConfig(JSGetQueryString('type'), {
                                                    configs: arr,
                                                    description: data
                                                }, form, win);
                                            }
                                        }
                                    }
                                }
                            })
                        }
                    }
                },
                {
                    xtype: 'button',
                    text: "添加新配置",
                    iconCls: 'icon_add',
                    handler: function (btn) {
                        var form = btn.ownerCt.ownerCt;
                        form.addFieldsetItem();
                    }
                }
            ]
        },
        items: [],
        addFieldsetItem: function (initData) {
            var me = this;
            JSSetLoading(true);
            var config = {};
            if (type == 'PAGE') {
                config = ({
                    xtype: 'page_fieldset',
                    flex: 1,
                    initData: initData || Ext.clone(CGP.compose.dspagetemplatequickcreate.config.Config.templates['小版PDF']),
                    title: '',
                });
            } else if (type == 'IMPRESSION') {
                config = ({
                    xtype: 'sheet_fieldset',
                    flex: 1,
                    initData: initData || Ext.clone(CGP.compose.dspagetemplatequickcreate.config.Config.templates['大版SVG']),
                    title: '',
                });
            }
            var com = me.add(config);
            me.showAddBtn();
            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                if (i == me.items.items.length - 2) {
                    item.expand();
                } else if (i == me.items.items.length - 1) {//最后的按钮
                } else {
                    item.collapse();
                }
            }
            JSSetLoading(false);
        },
        showAddBtn: function () {
            var me = this;
            var btn = me.getComponent('add');
            me.remove(btn);
            me.add({
                xtype: 'panel',
                width: '90%',
                border: false,
                itemId: 'add',
                isValid: function () {
                    return true;
                },
                layout: {
                    type: 'hbox',
                    align: 'center',
                    pack: 'center'
                },
                items: [
                    {
                        xtype: 'button',
                        iconCls: 'icon_add',
                        ui: 'default-toolbar-small',
                        text: '添加新配置',
                        margin: '10 25',
                        handler: function (btn) {
                            var form = btn.ownerCt.ownerCt;
                            form.addFieldsetItem();
                        }
                    }
                ]
            });
        },
        isValid: function () {
            this.msgPanel.hide();
            var isValid = true,
                errors = {};
            var firstError = null;
            this.items.items.forEach(function (f) {
                if (f.itemId != 'add') {
                    if (!f.isValid()) {
                        var errorInfo = f.getErrors();
                        if (Ext.isObject(errorInfo) && !Ext.Object.isEmpty(errorInfo)) {
                            errors = Ext.Object.merge(errors, errorInfo);
                        } else {
                            errors[f.getFieldLabel()] = errorInfo;
                        }
                        isValid = false;
                        if (Ext.isEmpty(firstError)) {
                            firstError = f;
                            f.expand();
                        } else {
                            f.collapse();
                        }
                    } else {
                        f.collapse();
                    }
                }
            });
            isValid ? null : this.showErrors(errors);
            return isValid;
        },
        listeners: {
            afterrender: function () {
                var me = this;
                me.addFieldsetItem();
                me.showAddBtn();
            }
        }
    });
    page.add([form]);
});