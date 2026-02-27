/**
 * Created by nan on 2019/4/3.
 */
Ext.define('CGP.mmaterialprocess.mbom.view.mbidecision.view.valueExV3.view.SetExpressionValueWindow', {
    extend: 'Ext.window.Window',
    requires: ['Ext.ux.form.ErrorStrickForm'],
    controller: Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.valueExV3.controller.Controller'),
    expressionValueStore: null,//记录expressionValue的store
    configurableId: null,//旧的配置现在暂时没用到,
    isCanUseTemplate: false,//是否可以使用快捷的模板来创建function表达式
    uxTextareaContextData: null,
    createOrEdit: 'create',//以上3个参数时必须传的
    height: '70%',
    constrain: true,
    modal: true,
    width: 800,
    maximizable: true,
    layout: 'fit',
    validExpressionContainer: null,
    saveHandler: null,//自定义的保存操作
    initComponent: function () {
        var me = this;
        me.createOrEdit = me.expressionValueStore.getCount() > 0 ? 'edit' : 'create';//是否已经有数据
        me.title = i18n.getKey(me.createOrEdit) + i18n.getKey('ExpressionValue');
        var validExpressionContainer = me.validExpressionContainer = Ext.create('CGP.mmaterialprocess.mbom.view.mbidecision.view.valueExV3.view.ValidExpressionContainer', {
            itemId: JSGetUUID(),
            name: JSGetUUID(),
            gridConfigRenderTo: JSGetUUID(),
            isCanUseTemplate: me.isCanUseTemplate,
            uxTextareaContextData: me.uxTextareaContextData
            //configurableId: configurableId
        });
        validExpressionContainer.getComponent('clazz').store = Ext.create('Ext.data.Store', {//现在把范围表达式暂时不启用
            autoSync: true,
            autoLoad: true,
            fields: [
                {name: 'name', type: 'string'},
                {name: 'class', type: 'string'}
            ],
            data: [
                {class: 'com.qpp.cgp.expression.Expression', name: 'CustomExpression'},
                {class: 'com.qpp.cgp.expression.RegexExpression', name: 'RegexExpression'},
                {class: 'com.qpp.cgp.expression.RangeExpression', name: 'RangeExpression'}
            ]
        });

        me.items = [{
            xtype: 'errorstrickform',
            autoScroll: true,
            itemId: 'conditionsForm',
            fieldDefaults: {
                allowBlank: false
            },
            isValid: function () {
                this.msgPanel.hide();
                var errors = {};
                var isValid = true;
                var validExpressionContainer = this.items.items[0];
                validExpressionContainer.items.items.forEach(function (f) {
                    if (f.xtype == 'uxfieldcontainer') {
                        if (!f.isValid()) {
                            isValid = false;
                            errors[f.getFieldLabel()] = '不允许为空';
                        }
                    } else {
                        if (!f.isValid()) {
                            isValid = false;
                            errors[f.getFieldLabel()] = f.getErrors();
                        }
                    }

                });
                isValid ? null : this.showErrors(errors);
                return isValid;
            },
            items: [
                validExpressionContainer
            ],
            bbar: ['->',
                {
                    xtype: 'button',
                    text: i18n.getKey('save'),
                    iconCls: 'icon_save',
                    handler: me.saveHandler || function (btn) {
                        var form = btn.ownerCt.ownerCt;
                        var window = form.ownerCt;
                        var validExpressionContainer = form.items.items[0];
                        if (form.isValid()) {
                            var data = validExpressionContainer.getValidExpressionContainerValue();
                            if (data) {
                                var record = null;
                                window.expressionValueStore.removeAll();
                                record = new window.expressionValueStore.model(data);
                                window.expressionValueStore.add(record);
                                window.close();
                            }
                        }
                    }
                },
                {
                    xtype: 'button',
                    text: i18n.getKey('cancel'),
                    iconCls: 'icon_cancel',
                    handler: function (btn) {
                        var form = btn.ownerCt.ownerCt;
                        var win = form.ownerCt;
                        win.close();
                    }
                }
            ]
        }];
        if (me.createOrEdit == 'edit') {
            me.validExpressionContainer.setValidExpressionContainerValue(me.expressionValueStore.getAt(0).getData());
        }
        me.callParent();
    }
})
