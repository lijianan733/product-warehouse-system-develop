/**
 * Created by nan on 2020/3/26.
 * 切换物料时，提示保存
 * 1.保存，和删除，触发自定义dirty事件
 *
 */
Ext.define("CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.view.CenterContainer", {
    extend: "Ext.panel.Panel",
    layout: 'fit',
    region: 'center',
    controller: null,
    createOrEdit: 'create',
    materialMappingDTOConfig: null,
    productConfigDesignId: null,
    isDirty: false,
    materialId: null,//记录当前显示的是哪个物料
    MMTDetail: null,//记录当前显示
    id: 'productMaterialMappingV3_CenterContainer',
    refreshData: function (materialPath, MMTDetail, ubiMaterialMappingDTOConfig) {
        var me = this;
        me.el.mask('loading...');
        me.MMTDetail = MMTDetail;
        me.materialPath = materialPath;
        me.materialId = MMTDetail ? MMTDetail._id : null;
        setTimeout(function () {
            if (MMTDetail) {
                var toolbar = me.getDockedItems('toolbar[dock="top"]')[0];
                toolbar.show();
                var saveBtn = toolbar.getComponent('saveBtn');
                if (MMTDetail.clazz == 'com.qpp.cgp.domain.bom.MaterialSpu') {
                    saveBtn.setText('创建空白的配置');
                } else {
                    saveBtn.setText(i18n.getKey('save'));
                }
                for (var i = 0; i < me.items.items.length; i++) {
                    var item = me.items.items[i];
                    item.show();
                }
            } else {
                var toolbar = me.getDockedItems('toolbar[dock="top"]')[0];
                toolbar.hide();
                for (var i = 0; i < me.items.items.length; i++) {
                    var item = me.items.items[i];
                    item.hide();
                }
            }
            if (materialPath) {
                var materialMappingDTOConfig = me.materialMappingDTOConfig = ubiMaterialMappingDTOConfig ||
                    me.controller.getMaterialMappingDTOConfig(materialPath, me.productConfigDesignId, false, me.configType).pop();
            }
            if (materialMappingDTOConfig) {
                me.createOrEdit = 'edit';
            } else {
                me.createOrEdit = 'create';
            }
            for (var i = 0; i < me.items.items.length; i++) {
                var item = me.items.items[i];
                if (MMTDetail) {
                    item.refreshData(MMTDetail, materialMappingDTOConfig);
                }
            }
            me.el.unmask();
            if (MMTDetail) {
                me.fireEvent('completeRefreshData', me);
            }
        }, 100);
    },
    listeners: {
        afterrender: function (tabPanel) {
            var toolbar = tabPanel.getDockedItems('toolbar[dock="top"]')[0];
            toolbar.hide();
            tabPanel.items.items.forEach(function (item) {
                item.hide();
            })
        },
        completeRefreshData: function (centerPanel) {
            var bomTree = Ext.getCmp('leftBomTree');
            var attributePath = bomTree.attributePath;
            if (attributePath) {
                var spuAttributePanel = centerPanel.getComponent('spuAttributePanel');
                var spuAttributeLeftTree = spuAttributePanel.getComponent('spuAttributeTree');
                centerPanel.setActiveTab(spuAttributePanel);
                spuAttributeLeftTree.selectPath(bomTree.attributePath);
                bomTree.attributePath = null;
            }
        },
    },
    isValid: function () {
        var me = this;
        var isValid = true;
        me.items.items.forEach(function (item) {
            if (item.isValid() == false) {
                isValid = false;
                me.setActiveTab(item);
            }
        });
        return isValid;
    },
    getValue: function () {
        var me = this;
        var result = {};
        var spuAttributePanel = me.getComponent('spuAttributePanel');
        result = {
            productConfigDesignId: me.productConfigDesignId,
            materialPath: me.materialPath,
            clazz: 'com.qpp.cgp.domain.bom.MaterialMvtDesignAttrConfig',
            designAttrMappings: spuAttributePanel.getValue(),
            description: me.materialMappingDTOConfig ? me.materialMappingDTOConfig.description : null
        };
        if (me.configType == 'mappingConfig') {
            delete result.productConfigDesignId;
            result.productConfigMappingId = me.productConfigDesignId;
        }
        result.mappingRules = me.controller.createMaterialMappingConfigDomain(result, me.configType);
        console.log(result);
        return result;
    },
    initComponent: function () {
        var me = this;
        //定义新的事件
        me.addEvents({
            "dirty": true,
            'completeRefreshData': true//配置详情完成刷新
        });
        me.on('dirty', function () {
            this.isDirty = true;
            console.log('dirty');
        }, this);
        var controller = me.controller = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.controller.Controller');
        var spuAttributePanel = Ext.create('CGP.product.view.productconfig.productdesignconfig.view.material_design_attribute_mapping.view.SpuAttributePanel', {
            title: i18n.getKey('material') + i18n.getKey('attribute') + i18n.getKey('mapping') + i18n.getKey('config'),
            itemId: 'spuAttributePanel',
            header: false,
        });
        me.items = [spuAttributePanel];
        me.tbar = [
            {
                xtype: 'button',
                text: '<font color="red">' + i18n.getKey('save') + '</font>',
                iconCls: 'icon_save',
                itemId: 'saveBtn',
                handler: function (btn) {
                    var centerPanel = btn.ownerCt.ownerCt;
                    if (centerPanel.isValid()) {
                        var data = centerPanel.getValue();
                        centerPanel.el.mask('loading..');
                        var recordId = me.materialMappingDTOConfig ? me.materialMappingDTOConfig._id : null;
                        setTimeout(function () {
                            controller.saveProductMaterialMappingConfig(data, me.createOrEdit, recordId, me);
                        }, 100)
                    }
                }
            },
            '|',
            {
                xtype: 'combo',
                emptyText: 'PropertyModelId',
                name: 'propertyModelId',
                itemId: 'propertyModelId',
                allowBlank: false,
                haveReset: true,
                autoSelect: false,
                forceSelection: false,
                growToLongestValue: false,
                queryCaching: false,
                queryMode: 'local',
                valueField: 'value',
                displayField: 'display',
                fieldLabel: 'propertyModelId',
                store: {
                    xtype: 'store',
                    data: [],
                    fields: [
                        {
                            type: 'string', name: 'value'
                        }, 'display'
                    ]
                },
                listeners: {
                    afterrender: function () {
                        var arr = [];
                        var str = Ext.util.Cookies.get('propertyModelId');
                        if (str) {
                            arr = Ext.JSON.decode(str);
                            var newArr = arr.map(function (item) {
                                return {
                                    value: item,
                                    display: item
                                };
                            })
                            arr = newArr;
                        }
                        this.store.proxy.data = arr;
                        this.store.load();
                    },
                }
            },
            {
                xtype: 'button',
                iconCls: 'icon_test',
                text: '测试',
                handler: function (btn) {
                    var propertyModelIdField = btn.ownerCt.getComponent('propertyModelId');
                    var panel = btn.ownerCt.ownerCt;
                    var materialMappingDTOConfig = panel.materialMappingDTOConfig;
                    if (propertyModelIdField.isValid()) {
                        var propertyModelId = propertyModelIdField.getValue();
                        var url = adminPath + `api/materialMvtDesignAttrConfigs/test?materialMvtDesignConfigId=${materialMappingDTOConfig._id}&propertyModelId=${propertyModelIdField.getValue()}`;
                        JSAjaxRequest(url, "POST", true, null, false, function (require, success, response) {
                            if (success) {
                                var responseText = Ext.JSON.decode(response.responseText);
                                if (responseText.success) {
                                    var str = Ext.util.Cookies.get('propertyModelId');
                                    var arr = (str ? Ext.JSON.decode(str) : []);
                                    arr.indexOf(propertyModelId) == -1 ? arr.push(propertyModelId + '') : null;
                                    Ext.util.Cookies.set('propertyModelId', Ext.JSON.encode(arr));
                                    var rtObject = responseText.data;
                                    if (!Ext.Object.isEmpty(rtObject)) {
                                        JSShowJsonDataV2(rtObject, '测试结果');
                                    }
                                }
                            }
                        }, true);
                    }
                }
            }, {
                xtype: 'displayfield',
                value: `<font color="red" style="font-weight: bold"> 确保数据保存后，再进行测试 </font>`
            }
        ];
        me.callParent();
    }
})
