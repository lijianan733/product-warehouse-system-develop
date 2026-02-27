/**
 * @Description: 父fieldset 复制功能
 * @author nan
 * @date 2024/7/31
 */
Ext.Loader.syncRequire([
    'CGP.compose.dspagetemplatequickcreate.config.Config',
    'CGP.compose.dspagetemplatequickcreate.view.RequestParam'
])
Ext.define("CGP.compose.dspagetemplatequickcreate.view.SupFieldset", {
    extend: 'Ext.ux.form.field.UxFieldSet',
    alias: 'widget.sub_fieldset',
    collapsible: true,
    legendItemConfig: {
        deleteBtn: {
            hidden: true,
            disabled: true
        }
    },
    configName: null,
    //额外的功能按钮,对象来存,
    extraButtons: {
        name: {
            xtype: 'textfield',
            iconCls: 'icon_copy',
            emptyText: '配置名,修改时会同步修改该配置下所有描述信息',
            margin: '0 5',
            width: 450,
            handler: function () {
                console.log(arguments)
            },
            listeners: {
                change: function (field, newValue, oldValue) {
                    var fieldset = this.ownerCt.ownerCt;
                    fieldset.configName = newValue;
                    var descArr = fieldset.query('[name=description]');
                    descArr.map(function (item) {
                        item.setValue(newValue);
                    });
                }
            }
        },
        delete: {
            xtype: 'button',
            tooltip: '删除配置',
            itemId: 'deleteBtn',
            text: '删除',
            margin: '0 5',
            ui: 'default-toolbar-small',
            iconCls: 'icon_cancel',
            handler: function (btn) {
                var fieldset = btn.ownerCt.ownerCt;
                var container = fieldset.ownerCt;
                if (container.items.items.length == 2) {
                    Ext.Msg.alert(i18n.getKey('prompt'), '必须至少存在一套快速新建配置');
                    return;
                }
                Ext.Msg.confirm(i18n.getKey('prompt'), i18n.getKey('deleteConfirm'), function (selector) {
                    if (selector == 'yes') {
                        //触发修改事件
                        container.remove(fieldset);
                    }
                })
            }
        },
        json: {
            xtype: 'button',
            iconCls: 'icon_check',
            text: '当前JSON',
            margin: '0 5',
            ui: 'default-toolbar-small',
            handler: function (btn) {
                var fieldset = btn.ownerCt.ownerCt;
                var currentData = fieldset.getValue();
                JSShowJsonData(currentData, 'JSON');
            }
        },
        copy: {
            xtype: 'button',
            iconCls: 'icon_copy',
            text: '复制',
            ui: 'default-toolbar-small',
            handler: function (btn) {
                var fieldset = btn.ownerCt.ownerCt;
                var initData = fieldset.diyGetValue();
                var form = fieldset.ownerCt;
                form.addFieldsetItem(Ext.clone(initData));
                Ext.Msg.alert('提示', '复制完成');
            }
        },
    },
    initData: null,
    getErrors: function () {
        var me = this;
        console.log(arguments)
        return me.Errors;
    },
    diyGetValue: function () {
        var me = this;
        var currentData = me.getValue();
        var result = Ext.Object.merge(me.initData, currentData);
        console.log(result);
        return result;
    },
    initComponent: function () {
        var me = this;
        me.callParent();
        me.on('afterrender', function () {
            if (me.initData) {
                me.setValue(me.initData);
            }
            setTimeout(function () {
                me.doLayout();
            }, 500);
        });
    }
})
