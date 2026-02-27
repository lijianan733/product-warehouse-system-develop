/**
 * @Description:合并导航配置的弹窗
 * @author nan
 * @date 2024/5/7
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.view.ProfileAttributeTree',
    'CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.view.ProfileAttributeTree',
    'CGP.common.stepv2.StepPanelV2',
    'CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.view.MergeProfileConfigPanel',
    'CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.view.ProfileGridCombo'
])
Ext.define('CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.view.MergeProfileConfigWin', {
    extend: 'Ext.window.Window',
    alias: 'widget.merge_profile_config_win',
    modal: true,
    constrain: true,
    maximizable: true,
    title: '合并Profile',
    layout: 'fit',
    sourceProductId: null,
    sourceVersionedProductAttributeId: null,
    targetProductId: null,
    targetVersionedProductAttributeId: null,
    outGrid: null,
    initComponent: function () {
        var me = this;
        var targetProfileStore = Ext.create('CGP.product.view.productattributeprofile.store.ProfileStore', {
            storeId: 'targetProfileStore',
            queryMode: 'local',
            params: {
                filter: Ext.JSON.encode([{
                    name: 'productId',
                    type: 'number',
                    value: me.targetProductId
                }])
            },
        });
        var sourceProfileStore = Ext.create('CGP.product.view.productattributeprofile.store.ProfileStore', {
            storeId: 'sourceProfileStore',
            queryMode: 'local',
            params: {
                filter: Ext.JSON.encode([{
                    name: 'productId',
                    type: 'number',
                    value: me.sourceProductId
                }])
            },
        });
        var targetProductId = me.targetProductId;
        var contentData = JSBuildProductContentData(targetProductId);
        //添加一个名为index的属性,该属性代表该导航项的位置
        JSAddExtraContextData(contentData, 'args.context');
        Ext.create('CGP.common.condition.store.ContentAttributeStore', {
            storeId: 'contentAttributeStore',
            data: contentData
        });
        me.items = [{
            xtype: 'step_panel_v2',
            saveHandler: function () {
                var me = this;
                var win = me.ownerCt;
                var currentPanel = me.getCurrentPanel();
                var data = currentPanel.diyGetValue();
                console.log(data);
                Ext.Msg.confirm('提醒', '是否确定合并?', function (selector) {
                    if (selector == 'yes') {
                        var url = adminPath + 'api/attributeProfile/merge';
                        JSAjaxRequest(url, 'POST', true, data, '合并完成！', function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                if (responseText.success) {
                                    win.outGrid.store.load();
                                    win.close();
                                }
                            }
                        }, true)
                    }
                })
            },
            stepOuterToolBarCfg: {
                layout: {
                    type: 'hbox',
                    align: 'center',
                    pack: 'center'
                },
            },
            stepBarCfg: {
                height: 80,
                width: '100%',
                margin: '10 0 0 0',
                allowItemClick: false,
                allowClickChangeProcess: false,
                stepItemContainerArr: [
                    {
                        xtype: 'step_item_container',
                        stepTitleConfig: {
                            width: '100%',
                            html: '选合并Profile的方式'
                        },
                        stepItemV2Config: {},
                    },
                    {
                        xtype: 'step_item_container',
                        stepTitleConfig: {
                            width: '100%',
                            html: '合并Profile'
                        },
                        stepItemV2Config: {},
                    },
                ],
            },
            items: [
                {
                    xtype: 'errorstrickform',
                    defaults: {
                        margin: '5 25',
                        width: 350,
                    },
                    items: [
                        {
                            xtype: 'combo',
                            itemId: 'type',
                            name: 'type',
                            displayField: 'display',
                            valueField: 'value',
                            editable: false,
                            allowBlank: false,
                            fieldLabel: '合并方式',
                            value: 'single',
                            store: {
                                xtype: 'store',
                                fields: [
                                    'value', 'display'
                                ],
                                data: [
                                    {
                                        display: '一对一完全合并',
                                        value: 'single'
                                    },

                                    {
                                        display: '自定义合并',
                                        value: 'multi'
                                    }
                                ]
                            },
                            listeners: {
                                change: function (field, newValue, oldValue) {
                                    var sourceProfile = field.ownerCt.getComponent('sourceProfile');
                                    var targetProfile = field.ownerCt.getComponent('targetProfile');
                                    sourceProfile.setVisible(newValue === 'single');
                                    sourceProfile.setDisabled(newValue !== 'single');
                                    sourceProfile.setValue(null);
                                    targetProfile.setValue(null);
                                    targetProfile.store.clearFilter();
                                    targetProfile.store.load();
                                    sourceProfile.store.clearFilter();
                                    sourceProfile.store.load();
                                }
                            }
                        },
                        {
                            xtype: 'profile_grid_combo',
                            productId: me.sourceProductId,
                            attributeVersionId: me.sourceVersionedProductAttributeId,
                            name: 'sourceProfile',
                            itemId: 'sourceProfile',
                            profileStore: sourceProfileStore,
                            fieldLabel: '源Profile',
                            haveReset: true,
                            lastQuery: '',
                            listeners: {
                                expand: function () {
                                    var targetProfile = this.ownerCt.getComponent('targetProfile');
                                    var data = targetProfile.getArrayValue();
                                    this.store.clearFilter();
                                    if (data) {
                                        this.store.addFilter({
                                            filterFn: function (item) {
                                                return (item.get('_id') !== data._id);
                                            }
                                        })
                                    }
                                    this.store.reload();
                                },
                                change: function (field, newValue, oldValue) {
                                    var data = field.getArrayValue() || {};
                                    var targetProfile = this.ownerCt.getComponent('targetProfile');
                                    targetProfile.store.clearFilter();
                                    if (newValue) {
                                        targetProfile.store.filter(function (item) {
                                            return (item.get('_id') !== data._id);
                                        });
                                    }
                                }
                            }
                        },
                        {
                            xtype: 'profile_grid_combo',
                            productId: me.targetProductId,
                            attributeVersionId: me.targetVersionedProductAttributeId,
                            name: 'targetProfile',
                            itemId: 'targetProfile',
                            lastQuery: '',
                            haveReset: true,
                            profileStore: targetProfileStore,
                            fieldLabel: '目标Profile',
                            listeners: {
                                expand: function () {
                                    var sourceProfile = this.ownerCt.getComponent('sourceProfile');
                                    var data = sourceProfile.getArrayValue();
                                    this.store.clearFilter();
                                    if (data) {
                                        this.store.filter(function (item) {
                                            return (item.get('_id') !== data._id);
                                        });
                                        console.log(this.store)
                                    }
                                },
                                change: function (field, newValue, oldValue) {
                                    var data = field.getArrayValue() || {};
                                    var sourceProfile = this.ownerCt.getComponent('sourceProfile');
                                    sourceProfile.store.clearFilter();
                                    if (newValue) {
                                        sourceProfile.store.filter(function (item) {
                                            return (item.get('_id') !== data._id);
                                        });
                                    }
                                }
                            }
                        }
                    ],
                    initData: function () {
                        /*        var me = this;
                                var win = me.ownerCt.ownerCt;
                                me.buildFormItem({
                                    "productId": win.sourceProductId,
                                    "bomId": win.sourceBomId,
                                }, {
                                    "productId": win.targetProductId,
                                    "bomId": win.targetBomId,
                                });*/
                    },
                    listeners: {
                        afterrender: function () {
                            var me = this;
                            me.initData();
                        }
                    }
                },
                {
                    xtype: 'merge_profile_config_panel',
                    width: 1000,
                    height: 600,
                    sourceProductId: me.sourceProductId,
                    sourceVersionedProductAttributeId: me.sourceVersionedProductAttributeId,
                    targetProductId: me.targetProductId,
                    targetVersionedProductAttributeId: me.targetVersionedProductAttributeId,
                    initData: function () {
                        var panel = this;
                        var prePanel = panel.ownerCt.getPrePanel();
                        var prePanelData = prePanel.getValue();
                        console.log(prePanelData);
                        var leftPanel = me.down('[itemId=leftPanel]');
                        var rightPanel = me.down('[itemId=rightPanel]');
                        var left_grid_combo = leftPanel.down('[xtype=profile_grid_combo]');
                        var right_grid_combo = rightPanel.down('[xtype=profile_grid_combo]');
                        panel.mergeType = prePanelData.type;
                        if (prePanelData.type == 'single') {
                            //判断是否有重复的skuId
                            var win = panel.ownerCt.ownerCt;
                            var controller = Ext.create('CGP.product.view.productconfig.productbomconfig.view.mergeprofileconfig.controller.Controller');
                            var isExtra = controller.judgeSameSkuId(prePanelData.sourceProfile, prePanelData.targetProfile);
                            if (!isExtra) {
                                leftPanel.selectProfileRecord(prePanelData.sourceProfile._id);
                                rightPanel.selectProfileRecord(prePanelData.targetProfile._id);
                                left_grid_combo.setReadOnly(true);
                                right_grid_combo.setReadOnly(true);
                                leftPanel.setVisible(false);
                                //合并节点
                                setTimeout(function () {
                                    leftPanel.totalMerge();
                                }, 1200);
                            } else {
                                JSSetLoading(false);
                                prePanel.ownerCt.setProcess(0);
                            }
                        } else if (prePanelData.type == 'multi') {
                            left_grid_combo.setValue(null);
                            leftPanel.setVisible(true);
                            left_grid_combo.setReadOnly(false);
                            left_grid_combo.store.filter(function (item) {
                                return (item.get('_id') !== prePanelData.targetProfile._id);
                            });
                            rightPanel.selectProfileRecord(prePanelData.targetProfile._id);
                            right_grid_combo.setReadOnly(true);
                        }
                    },
                }
            ],
            listeners: {
                activeChange: function () {
                    var me = this;
                    var win = me.ownerCt;
                    win.center();
                }
            }
        }];
        me.callParent();
    }
})