/**
 * @author xiu
 * @date 2024/3/1
 */
Ext.Loader.syncRequire([
    'CGP.product.view.productconfig.productbomconfig.view.MaterialMVTReuse',
])
Ext.define('CGP.product.view.productconfig.productbomconfig.view.MaterialMVTReusePage', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.material_mvt_reuse_page',
    layout: 'fit',
    title: i18n.getKey('管理子产品配置'),
    productBomId: null,
    materialId: null,
    materialName: null,
    initComponent: function () {
        var me = this,
            controller = Ext.create('CGP.product.view.productconfig.controller.Controller'),
            {productBomId, materialId, materialName} = me;

        me.items = [
            {
                xtype: 'errorstrickform',
                itemId: 'form',
                layout: 'vbox',
                defaults: {
                    margin: '10 20 5 20',
                },
                items: [
                    {
                        xtype: 'fieldcontainer',
                        layout: 'hbox',
                        items: [
                            {
                                xtype: 'atag_displayfield',
                                itemId: 'materialLogic',
                                value: `${materialName}` + ' <' + `<a href="#" style="color: #551aa9">${materialId}</a>` + '>',
                                margin: '0 5 0 10',
                                tooltip: '跳转至_物料',
                                labelWidth: 50,
                                fieldLabel: i18n.getKey('物料'),
                                clickHandler: function () {
                                    controller.jumpToMaterial(materialId);
                                }
                            },
                            {
                                xtype: 'button',
                                text: i18n.getKey('查看结构图'),
                                id: 'checkImage',
                                itemId: 'check_structure_chart',
                                margin: '0 5 0 10',
                                handler: function (btn) {
                                    controller.createMaterialImage(materialId);
                                }
                            },
                            {
                                xtype: 'button',
                                itemId: 'refresh',
                                componentCls: 'btnOnlyIcon',
                                iconCls: 'icon_refresh',
                                margin: '0 0 0 10',
                                handler: function (btn) {
                                    const form = btn.ownerCt.ownerCt,
                                        copyProductComp = form.getComponent('copyProductComp');

                                    copyProductComp.loadingCopyProductCompItem();
                                }
                            }
                        ]
                    },
                    {
                        xtype: 'material_mvt_reuse',
                        itemId: 'copyProductComp',
                        name: 'copyProductComp',
                        productBomId: productBomId,
                        title: JSCreateFont('green', true, '管理子产品配置', 15),
                    },
                ]
            },
        ]
        me.callParent(arguments);
    }
})