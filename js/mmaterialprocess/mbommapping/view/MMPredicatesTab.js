/**
 * Created by nan on 2019/4/28.
 * 对于决策树中有多个的MultipleMaterialScope的情况下
 * 为每一个MultipleMaterialScope中的所有物料进行排除
 */
Ext.define('CGP.mmaterialprocess.mbommapping.view.MMPredicatesTab', {
    extend: 'Ext.panel.Panel',
    title: i18n.getKey('mmPredicates'),
    mmPredicates: [],
    layout: 'border',
    header: false,
    defaults: {
        split: true,
        hideCollapseTool: true
    },
    mmtId: null,
    mbiId: null,
    mbiPath: null,
    createOrEdit: 'create',
    bomItemMultipleMaterialScopes: null,//获取到的scope对象,该属性在编辑时才有值
    initComponent: function () {
        var me = this;
        var controller = Ext.create('CGP.mmaterialprocess.mbommapping.controller.Controller');
        if (me.mbiId) {//有mbiId说明是编辑
            me.createOrEdit = 'edit';
            me.mbiPath = controller.getBomItemPath(me.mmtId, me.mbiId);
            me.bomItemMultipleMaterialScopes = controller.buildMMPredicatesData(me.mmtId, me.mbiPath);
        }
        var leftGrid = Ext.create('Ext.grid.Panel', {
            width: 200,
            itemId: 'leftGrid',
            region: 'west',
            border: false,
            header: false,
            deselect: true,
            collapsible: false,
            config: {
                rootVisible: false,
                useArrows: true,
                viewConfig: {
                    stripeRows: true
                }
            },
            store: Ext.create('Ext.data.Store', {
                autoSync: true,
                fields: [
                    {name: 'predicates', type: 'object'},
                    {
                        name: 'scopeId',
                        type: 'number'
                    }
                ],
                data: [],//可选物料数组
                proxy: {
                    type: 'memory'
                }
            }),
            columns: [
                {
                    text: i18n.getKey('需过滤的物料Scope'),
                    dataIndex: 'scopeId',
                    flex: 1,
                    renderer: function (value, metadata, record) {
                        return value;
                    }
                }
            ],
            listeners: {
                select: function (rowModel, record, index, eOpts) {
                    var MMPredicatesTab = rowModel.view.ownerCt.ownerCt;
                    var centerPanel = MMPredicatesTab.getComponent('centerPanel');
                    centerPanel.record = record;
                    var toolbar = centerPanel.getDockedItems('toolbar[dock="top"]')[0];
                    var saveBtn = toolbar.getComponent('save');
                    saveBtn.setDisabled(false);
                    var discreteExcludePredicateGrid = centerPanel.getComponent('discreteExcludePredicateGrid');
                    discreteExcludePredicateGrid.canAddMaterialArray = [];
                    var batchExcludePredicateGrid = centerPanel.getComponent('batchExcludePredicateGrid');
                    var discreteExcludePredicateGridData = [];
                    var batchExcludePredicateGridData = [];
                    //取出scope中的决策，加到对应的grid中
                    for (var i = 0; i < record.get('predicates').length; i++) {
                        var item = record.get('predicates')[i];
                        if (item.clazz == 'com.qpp.qris.eds.domain.mapping.DiscreteExcludePredicate') {//单个排除的断言
                            if (MMPredicatesTab.createOrEdit == 'edit') {//新建时加载所有物料，编辑时仅加载已经决策了的
                                if (Ext.Object.isEmpty(item.condition)) {
                                    discreteExcludePredicateGrid.canAddMaterialArray.push(item.mm);
                                } else {
                                    discreteExcludePredicateGridData.push(item);
                                }
                            } else {
                                discreteExcludePredicateGridData.push(item);
                            }
                        } else {//批量排除的断言com.qpp.qris.eds.domain.mapping.BatchExcludePredicate
                            batchExcludePredicateGridData.push(item);
                        }
                    }
                    discreteExcludePredicateGrid.store.proxy.data = discreteExcludePredicateGridData;
                    discreteExcludePredicateGrid.store.load();
                    discreteExcludePredicateGrid.leftGridRecord = record;
                    discreteExcludePredicateGrid.show();
                    batchExcludePredicateGrid.store.proxy.data = batchExcludePredicateGridData;
                    batchExcludePredicateGrid.store.load();
                    batchExcludePredicateGrid.show();
                }
            }
        });
        var discreteExcludePredicateGrid = Ext.create('CGP.mmaterialprocess.mbommapping.view.DisCreteExcludePredicateGrid', {
            hidden: true
        });
        var batchExcludePredicateGrid = Ext.create('CGP.mmaterialprocess.mbommapping.view.BatchExcludePredicateGrid', {
            hidden: true,
        });
        var centerPanel = Ext.create('Ext.panel.Panel', {
            layout: 'vbox',
            itemId: 'centerPanel',
            region: 'center',
            border: false,
            record: null,
            items: [discreteExcludePredicateGrid, batchExcludePredicateGrid],
            /**
             * 获取到该tab中两种grid中的数据
             */
            getValue: function () {
                var me = this;
                var data = [];
                var discreteExcludePredicateGrid = me.getComponent('discreteExcludePredicateGrid');
                var batchExcludePredicateGrid = me.getComponent('batchExcludePredicateGrid');
                data = data.concat(discreteExcludePredicateGrid.store.proxy.data);
                data = data.concat(batchExcludePredicateGrid.store.proxy.data);
                console.log(data);
                return data;
            },
            tbar: [
                {
                    xtype: 'button',
                    iconCls: 'icon_save',
                    disabled: true,
                    itemId: 'save',
                    text: i18n.getKey('save'),
                    handler: function (btn) {
                        var centerPanel = btn.ownerCt.ownerCt;
                        var result = centerPanel.getValue();
                        var unPredicateMaterials = [];
                        for (var i = 0; i < result.length; i++) {//判是否都已经填写完断言
                            if (Ext.Object.isEmpty(result[i].condition)) {
                                unPredicateMaterials.push(result[i].mm.idReference);
                            }
                        }
                        if (unPredicateMaterials.length > 0) {
                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('以下物料:' + unPredicateMaterials.toString() + '\n过滤条件不能为空'));

                        } else {
                            centerPanel.record.set('predicates', result);
                            Ext.Msg.alert(i18n.getKey('prompt'), i18n.getKey('modifySuccess'));
                        }
                    }
                }
            ]
        });
        me.items = [leftGrid, centerPanel];
        me.callParent();
    }
})
