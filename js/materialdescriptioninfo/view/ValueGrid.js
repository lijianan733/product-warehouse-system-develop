/**
 * Created by nan on 2023/4/14
 * 上下文结构
 * context={
 * "materialDesc":{},
 * "productAttributeValue":""
 * "materialAttribute":{}
 * }
 *
 */
Ext.Loader.syncRequire([
    'CGP.common.condition.controller.Controller',
])
Ext.define('CGP.materialdescriptioninfo.view.ValueGrid', {
    extend: 'CGP.common.condition.view.ConditionValueGrid',
    innerParamsIndex: 0,
    autoScroll: true,
    resourceName: i18n.getKey('condition'),
    contentAttributeStore: null,
    conditionController: null,
    env: 'material',//产品还是物料product/material
    constructor: function () {
        var me = this;
        me.outputValueColumn = {
            text: i18n.getKey('值'),
            dataIndex: 'outputValue',
            tdCls: 'vertical-middle',
            itemId: 'outputValue',
            flex: 1,
            renderer: function (value, mateData, record) {
                //自动换行的div
                return JSAutoWordWrapStr((value?.value || value?.calculationExpression) || '<font color="red">无返回值</font>')
            }
        }
        me.callParent(arguments);
    },
    initComponent: function () {
        var me = this;
        me.conditionController = Ext.create('CGP.common.condition.controller.Controller');
        if (me.env === 'product') {
            //修改win中conditionGrid,加上一个自定义的grid
            var items = me.winConfig.formConfig.items;
            for (var i = 0; i < items.length; i++) {
                var item = items[i];
                if (item.itemId === 'condition') {
                    Ext.Object.merge(item, {
                        conditionPanelItems: {
                            simpleConditionGrid: {
                                title: i18n.getKey('物料上下文条件'),
                                contentAttributeStore: Ext.data.StoreManager.get('materialContextStore')
                            },
                            diyConditionGridPanel: {
                                xtype: 'conditiongrid',
                                operationType: 'nantest',
                                title: i18n.getKey('产品上下文条件'),
                                hideConditionModel: true,
                                collapsed: false,
                                contentAttributeStore: Ext.data.StoreManager.get('productContextStore'),
                                itemId: 'productAttributeGrid',
                            },
                        }
                    });
                }
            }
        }
        me.deleteHandler = function (view, rowIndex, colIndex) {
            var grid = view.ownerCt;
            var store = view.getStore();
            if (store.proxy.data) {//处理本地数据
                store.proxy.data.splice(rowIndex, 1);
                store.load()
            }
        }
        /**
         * 保存时进行特殊处理，
         */
        me.winConfig.saveHandler = function (btn) {
            var form = btn.ownerCt.ownerCt,
                win = form.ownerCt,
                gridData = win.outGrid.store.proxy.data,
                isCondition = false,
                noneConditionItem = 0;
            if (form.isValid()) {
                var data = form.getValue();
                //处理初始化的store没配置data字段
                gridData ? null : gridData = [];
                gridData.forEach((item, index) => {
                    if (!item.condition) {
                        isCondition = true;
                        noneConditionItem = index;
                    }
                });

                // 不存在无条件 或者 提交的是有提见
                // data.outputValueType = controller.capitalizeFirstLetter(typeof data.outputValue.value);
                if (!isCondition) {
                    win.createOrEdit === 'create' ? gridData.push(data) : gridData[win.record.index] = data;
                    win.outGrid.store.load();
                    win.close();
                } else {
                    // 存在无条件的时候创建: 提交的需要是有条件
                    if (win.createOrEdit === 'create' && data.condition) {
                        gridData.push(data);
                        win.outGrid.store.load();
                        win.close();
                        // 存在无条件的时候修改: 修改原来的无条件 或者 提交的是有条件 可通过
                    } else if (win.createOrEdit === 'edit' && (noneConditionItem === win.record.index || data.condition)) {
                        gridData[win.record.index] = data;
                        win.outGrid.store.load();
                        win.close();
                    } else {
                        Ext.Msg.alert(i18n.getKey('prompt'), '无条件仅允许存在一条');
                    }
                }
            }
        };
        me.callParent();
    },
    isValid: function () {
        return true
    },
    tbar: {
        disabled: true,
        hiddenButtons: ['clear', 'delete', 'config', 'help', 'export', 'import'],
        btnRead: {
            xtype: 'displayfield',
            readOnly: true,
            allowBlank: false,
            width: 30,
            fieldLabel: JSCreateFont('green', true, i18n.getKey('value')),
        }
    },
    refreshData: function (data, record) {
        var me = this;
        var toolbar = me.getDockedItems('toolbar[dock="top"]')[0];
        //动态改变组件类型，和返回值类型，这里只能手动改winCfg
        if (record) {
            toolbar.setDisabled(false);
            var keyInfo = {
                "_id": record.get('key'),
                "clazz": "com.qpp.cgp.domain.bom.attribute.RtAttributeDef",
                "code": record.get('key'),
                "name": record.get('key'),
                "valueType": record.get('valueType'),
                "arrayType": "NON",
                "options": [],
            }
            me.outputValueComponent = me.conditionController.createFieldByRtAttribute(keyInfo, null, null, [], 'id');
            me.outputValueComponent.fieldLabel = i18n.getKey('attribute') + i18n.getKey('value');
            me.outputValueComponent.allowBlank = true;
            me.winConfig.formConfig.items[3] = me.outputValueComponent;
            me.winConfig.formConfig.items[1] = {
                name: 'outputValueType',
                itemId: 'outputValueType',
                xtype: 'hiddenfield',
                value: record.get('valueType')
            };
        } else {
            toolbar.setDisabled(true);
        }
        if (data) {
            me.setDisabled(false);
            me.store.proxy.data = (data);
            me.store.load();
        } else {
            me.setDisabled(true);
            me.store.proxy.data = [];
            me.store.load();
        }
    }
})

