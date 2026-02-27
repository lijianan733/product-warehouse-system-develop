/**
 * Created by nan on 2019/4/29.
 */
Ext.define('CGP.mmaterialprocess.mbommapping.view.MMPredicatesField', {
    extend: 'Ext.ux.form.field.UxFieldContainer',
    alias: 'widget.mmpredicatesfield',
    layout: 'hbox',
    labelAlign: 'left',
    defaults: {},
    allowBlank: false,
    mbiId: null,//选择的生产bomId
    mmtId: null,
    isValid: function () {
        var me = this;
        if (me.disabled) {
            return true;
        }
        if (me.allowBlank) {
            return true;
        }
        if (me.getValue()) {
            var controller = Ext.create('CGP.mmaterialprocess.mbommapping.controller.Controller');
            var isComplete = controller.predicateIsComplete(me.getValue());
            if (isComplete == true) {
                return true
            } else {
                return isComplete;
            }
        } else {
            return false;
        }
    },
    getErrors: function () {
        var me = this;
        var name = me.getFieldLabel();
        var result = {};
        result[name] = ['部分过滤条件未完整'];
        return result;
    },
    getValue: function () {
        var me = this;
        return me.getComponent('diyConditionExpression').getValue();
    },
    setValue: function (value) {
        var me = this;
        me.getComponent('diyConditionExpression').setValue(value);
    },
    initComponent: function () {
        var me = this;
        me.items = [
            {
                xtype: 'button',
                value: null,
                getValue: function () {
                    var me = this;
                    return me.value;
                },
                setValue: function (value) {
                    var me = this;
                    me.value = value;
                },
                /**
                 * 添加校验
                 */
                isValid: function () {
                    var me = this;
                    if (me.disabled) {
                        //禁用了的组件无需校验
                    } else {
                        var result = me.getValue();
                        if (result) {
                            return true;

                        } else {
                            return false;
                        }
                    }

                },
                itemId: 'diyConditionExpression',
                text: i18n.getKey('compile'),
                flex: 4,
                handler: function (button) {
                    var field = button.ownerCt;
                    if (!button.value) {
                    }
                    var mmPredicatesTab = Ext.create('CGP.mmaterialprocess.mbommapping.view.MMPredicatesTab', {
                        itemId: 'mmPredicatesTab',
                        mmtId: field.mmtId,
                        mbiId: field.mbiId,//选择的生产bomId
                        listeners: {
                            'afterrender': function (view) {
                                if (button.value) {
                                    var leftGrid = view.getComponent('leftGrid');
                                    if (view.bomItemMultipleMaterialScopes) {
                                        //编辑
                                        //material添加新的MultipleScope
                                        //把已经保存的数据，注入到view.bomItemMultipleMaterialScopes中
                                        for (var i = 0; i < view.bomItemMultipleMaterialScopes.length; i++) {
                                            var scope = view.bomItemMultipleMaterialScopes[i];
                                            button.value.forEach(function (buttonScope) {
                                                if (buttonScope.scopeId == scope.scopeId) {//有该数据
                                                    for (var j = 0; j < view.bomItemMultipleMaterialScopes[i].predicates.length; j++) {//导入对应物料的决策数据
                                                        var predicatesItem = view.bomItemMultipleMaterialScopes[i].predicates[j];
                                                        buttonScope.predicates.forEach(function (buttonPredicate) {
                                                            if (buttonPredicate.clazz != 'com.qpp.qris.eds.domain.mapping.BatchExcludePredicate') {
                                                                //单个物料的排除
                                                                if (buttonPredicate.mm.idReference == predicatesItem.mm.idReference) {
                                                                    predicatesItem.condition = buttonPredicate.condition;
                                                                }
                                                            }
                                                        })
                                                    }
                                                    for (var j = 0; j < buttonScope.predicates.length; j++) {//导入对应物料的条件决策数据
                                                        if (buttonScope.predicates[j].clazz == 'com.qpp.qris.eds.domain.mapping.BatchExcludePredicate') {
                                                            view.bomItemMultipleMaterialScopes[i].predicates.push(buttonScope.predicates[j]);
                                                        }
                                                    }
                                                }
                                            });
                                        }
                                        leftGrid.store.loadData(view.bomItemMultipleMaterialScopes);
                                    } else {
                                        leftGrid.store.loadData(button.value);
                                    }
                                }
                            }
                        }
                    });
                    var win = Ext.create('Ext.window.Window', {
                        modal: true,
                        constrain: true,
                        maximizable: true,
                        layout: 'fit',
                        width: '60%',
                        height: '70%',
                        title: i18n.getKey('optionalMaterials') + i18n.getKey('过滤') + i18n.getKey('config'),
                        items: [mmPredicatesTab],
                        bbar: [
                            '->',
                            {
                                xtype: 'button',
                                text: i18n.getKey('confirm'),
                                iconCls: 'icon_agree',
                                handler: function (btn) {
                                    var leftGrid = btn.ownerCt.ownerCt.items.items[0].getComponent('leftGrid');//保存了对各个分支的断言的grid
                                    var centerTab = leftGrid.ownerCt;
                                    var records = leftGrid.store.data;
                                    //每一个分支都要断言，每个分支里的物料如果配置了就需要有condition
                                    var controller = Ext.create('CGP.mmaterialprocess.mbommapping.controller.Controller');
                                    var resultData = [];
                                    for (var i = 0; i < records.items.length; i++) {
                                        var data = records.items[i].getData();
                                        if (centerTab.createOrEdit == 'edit') {//去除condition的决策
                                            for (var j = 0; j < data.predicates.length; j++) {
                                                if (Ext.Object.isEmpty(data.predicates[j].condition)) {
                                                    data.predicates.splice(j, 1);
                                                    j--;
                                                }
                                            }
                                        }
                                        resultData.push(data);
                                    }
                                    var isComplete = true;
                                    isComplete = controller.predicateIsComplete(resultData);
                                    if (isComplete == true) {
                                        button.value = resultData;
                                        win.close();
                                    } else {
                                        Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('以下scope：' + isComplete.toString() + '未配置完整'));
                                        console.log(isComplete);
                                    }
                                }
                            },
                            {
                                xtype: 'button',
                                text: i18n.getKey('cancel'),
                                iconCls: 'icon_cancel',
                                handler: function (btn) {
                                    win.close();
                                }
                            }
                        ]
                    });
                    win.show();
                }
            }
        ];
        me.callParent();
    }
})
