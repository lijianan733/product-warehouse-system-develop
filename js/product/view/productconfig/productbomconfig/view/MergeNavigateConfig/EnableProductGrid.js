/**
 * @Description:
 * @author nan
 * @date 2024/4/8
 */
Ext.define('CGP.product.view.productconfig.productbomconfig.view.MergeNavigateConfig.EnableProductGrid', {
    extend: 'Ext.ux.grid.ComponentGrid',
    alias: 'widget.enable_product_grid',
    isValid: function () {
        var selection = this.getView().getSelectionModel().getSelection();
        if (selection.length > 0) {
            return true;
        } else {
            Ext.Msg.alert('提醒', '请选择一个产品物料进行合并');
            return false;
        }
    },
    diyGetValue: function () {
        var selection = this.getView().getSelectionModel().getSelection();
        return selection[0]?.getData();
    },
    tbarCfg: {
        hidden: true
    },
    filterCfg: {
        hidden: true,
    },
    componentViewCfg: {
        columns: 1,
        width: '100%',
        flex: 1,
        multiSelect: false,
        tableAlign: 'center',
        actionBarCfg: {
            hidden: true
        },//编辑和删除的区域配置
        editHandler: function (btn) {
        },
        deleteHandler: function (btn) {
        },
        renderer: function (record, view, xindex) {
            var raw = record.raw;
            var productName = raw.productDTO.name;
            var productId = raw.productDTO.id;
            var materialName = raw.material.name;
            var materialId = raw.material._id;
            var description = raw.productConfigBom.description;
            var materialPath = raw.materialPath;
            var versionedProductAttribute = raw.versionedProductAttribute;
            var controller = Ext.create('CGP.product.view.productconfig.controller.Controller');
            return {
                xtype: 'fieldcontainer',
                layout: 'hbox',
                width: 1000,
                flex: 1,
                defaults: {
                    labelWidth: 40,
                    labelAlign: 'right',
                    margin: '5 8 5 8',
                },
                items: [
                    {
                        xtype: 'displayfield',
                        itemId: 'rownumberer',
                        labelWidth: 20,
                        width: 5,
                        value: `${xindex}.`,
                    },
                    // 产品
                    {
                        xtype: 'atag_displayfield',
                        itemId: 'product',
                        name: 'product',
                        value: productName + ' <' + `<a href="#" style="color: #551aa9">${productId}</a>` + ' > ',
                        tooltip: '跳转至_产品',
                        fieldLabel: i18n.getKey('产品'),
                        clickHandler: function () {
                            controller.jumpToProduct(productId);
                        }
                    },
                    // 物料
                    {
                        xtype: 'atag_displayfield',
                        itemId: 'material',
                        name: 'material',
                        value: materialName + ' <' + `<a href="#" style="color: blue">${materialId}</a>` + '>',
                        tooltip: '跳转至_物料',
                        margin: '5 10 5 20',
                        fieldLabel: i18n.getKey('物料'),
                        clickHandler: function () {
                            controller.jumpToMaterial(materialId);
                        }
                    },
                    // bom配置
                    {
                        xtype: 'displayfield',
                        itemId: 'bomConfig',
                        name: 'bomConfig',
                        value: description,
                        hidden: Ext.isEmpty(description),
                        labelWidth: 70,
                        fieldLabel: i18n.getKey('bomConfig'),
                    },
                    // 物料路径
                    {
                        xtype: 'atag_displayfield',
                        itemId: 'materialPath',
                        name: 'materialPath',
                        value: materialPath,
                        fieldLabel: i18n.getKey('物料路径'),
                        tooltip: materialPath,
                        labelWidth: 70,
                        clickHandler: function () {

                        },
                        renderer: function (value) {
                            var result = value;
                            if (value?.length > 30) {
                                result = value.substring(0, 28) + '  ...';
                            }
                            return result;
                        }
                    },
                    // 属性版本
                    {
                        xtype: 'displayfield',
                        itemId: 'bomConfig',
                        name: 'bomConfig',
                        labelWidth: 70,
                        value: versionedProductAttribute ? versionedProductAttribute._id : '无',
                        fieldLabel: i18n.getKey('属性版本'),
                    }
                ]
            };
        }
    },
    initComponent: function () {
        var me = this;
        var productBomId = me.productBomId;
        var productMaterialStore = Ext.create('Ext.data.Store', {
            autoLoad: true,
            fields: ['copy', 'material', 'materialPath', 'productConfigBom', 'productDTO', 'versionedProductAttribute'],
            proxy: {
                type: 'uxrest',
                url: adminPath + `api/productConfigBoms/${productBomId}/bomInfos`,
                reader: {
                    type: 'json',
                    root: 'data'
                }
            },
            listeners: {
                load: function () {
                    var me = this;
                    //只留下已完成子产品拷贝的配置
                    me.filter(function (item) {
                        return item.get('copy')
                    });
                }
            }
        });
        me.store = productMaterialStore;
        me.callParent();
    }
})