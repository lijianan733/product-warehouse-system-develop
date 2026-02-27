/**
 * @Description:
 * @author nan
 * @date 2024/4/3
 */

Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productbomconfig.view.MergeNavigateConfig.EnableProductGrid',
    'CGP.product.view.productconfig.productbomconfig.view.MergeNavigateConfig.MergeNavigateConfigPanel',
    'CGP.product.view.productconfig.productbomconfig.view.MergeNavigateConfig.SelectSourceAndAimConfigPanel',
    'CGP.common.stepv2.StepPanelV2',
])
Ext.define('CGP.product.view.productconfig.productbomconfig.view.MergeNavigateConfig.MergeNavigateConfigWin', {
    extend: 'Ext.window.Window',
    alias: 'widget.merge_navigate_config_win',
    modal: true,
    constrain: true,
    maximizable: true,
    title: '合并子产品导航',
    layout: 'fit',
    targetProductId: null,
    targetBomId: null,//目标数据所在bom
    sourceBomId: null,//数据源所在bom
    sourceProductId: null,
    materialPath: null,//目标数据所在bom的物料路径
    initComponent: function () {
        var me = this;
        var targetProductId = me.targetProductId;
        var contentData = JSBuildProductContentData(targetProductId);
        //添加一个名为index的属性,该属性代表该导航项的位置
        contentData.push({
            key: 'index',
            type: 'other',
            valueType: 'Number',
            selectType: 'NON',
            attrOptions: [],
            required: true,
            displayName: '导航项index',
            keyType: 'skuId',
            path: 'args.context',//该属性在上下文中的路径
            attributeInfo: {},
            id: 'index',
            allowArgsToAttrs: false,
            code: 'index'
        });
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
                var data = {};
                var items = me.items.items;
                Ext.Msg.confirm('提醒', '是否确定合并?', function (selector) {
                    if (selector == 'yes') {
                        var url = adminPath + 'api/productMaterialCopy/copyNavBar';
                        items.map(function (item) {
                            if (item.diyGetValue) {
                                data[('item' + item.index)] = item.diyGetValue();
                            } else if (item.getValue) {
                                data[('item' + item.index)] = item.getValue();
                            }
                            console.log(data);
                        });
                        var targetViewId = data.item0.target.productViewConfigId.configId;
                        var sourceViewId = data.item0.source.productViewConfigId.configId;
                        JSAjaxRequest(url, 'POST', true, {
                            //拷贝数据源
                            "sourceBomId": win.sourceBomId,
                            "sourceViewId": sourceViewId,
                            //目标产品
                            "targetBomId": win.targetBomId,
                            "targetViewId": targetViewId,
                            materialPath: win.materialPath,
                            "navigationConfigDTO": data.item1,
                        }, false, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                if (responseText.success) {
                                    Ext.Msg.confirm('提示', '导航合并完成,是否查看结果?', function (selector) {
                                        if (selector == 'yes') {

                                            for (var i = 0; i < top.frames.length; i++) {
                                                var frame = top.frames[i];
                                                if (Object.keys(frame).length > 0) {//说明是个正常有数据的iframe
                                                    var builderConfigTab = frame.Ext.getCmp('builderConfigTab');
                                                    if (builderConfigTab && builderConfigTab.productId == win.targetProductId) {
                                                        var topTab = top.Ext.getCmp('tabs');
                                                        var tabId = 'productconfig_' + win.targetProductId;
                                                        var tab = topTab.getComponent(tabId);
                                                        topTab.setActiveTab(tab);
                                                        var navigationV3Controller = Ext.create('CGP.product.view.productconfig.productviewconfig.view.navigationV3.controller.Controller');
                                                        navigationV3Controller.checkHaveNavigationV3(targetViewId, builderConfigTab, win.targetBomId);
                                                        break;
                                                    }
                                                }
                                            }
                                        }
                                    });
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
                    /*     {
                             xtype: 'step_item_container',
                             stepTitleConfig: {
                                 width: '100%',
                                 html: '选择产品物料'
                             },
                             stepItemV2Config: {
                                 status: 0,
                             },
                         },*/
                    {
                        xtype: 'step_item_container',
                        stepTitleConfig: {
                            width: '100%',
                            html: '选择源和目标ViewConfig'
                        },
                        stepItemV2Config: {},
                    },
                    {
                        xtype: 'step_item_container',
                        stepTitleConfig: {
                            width: '100%',
                            html: '合并配置'
                        },
                        stepItemV2Config: {},
                    },
                ],
            },
            items: [
                /*         {
                             xtype: 'enable_product_grid',
                             productBomId: productBomId,
                             itemId: 'selectProduct',
                             height: 350,
                             width: 1100,
                         },*/
                {
                    xtype: 'select_source_and_aim_config_panel',
                    width: 800,
                    height: 350,
                    initData: function () {
                        var me = this;
                        var win = me.ownerCt.ownerCt;
                        me.buildFormItem({
                            "productId": win.sourceProductId,
                            "bomId": win.sourceBomId,
                        }, {
                            "productId": win.targetProductId,
                            "bomId": win.targetBomId,
                        });
                    },
                    listeners: {
                        afterrender: function () {
                            var me = this;
                            me.initData();
                        }
                    }
                },
                {
                    xtype: 'merge_navigate_config_panel',
                    width: 1000,
                    height: 600,
                    initData: function () {
                        var me = this;
                        var prePanel = me.ownerCt.getPrePanel();
                        var prePanelData = prePanel.diyGetValue();
                        var sourceViewConfigId = prePanelData.source.productViewConfigId.configId;
                        var targetViewConfigId = prePanelData.target.productViewConfigId.configId;
                        me.refreshData(sourceViewConfigId, targetViewConfigId);
                    },
                }
            ],
            listeners: {
                activeChange: function (panel, currentPanel, newPanel) {
                    var me = this;
                    var win = me.ownerCt;
                    //不知道为啥渲染错位，现在只能改下宽高，重新渲染
                    var targetPanel = newPanel.getPanelByIndex(panel.index);
                    var width = targetPanel.width;
                    win.center();
                    win.setWidth(width + 1);
                }
            }
        }];
        me.callParent();
    }
})