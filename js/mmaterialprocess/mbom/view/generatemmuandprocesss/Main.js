/**
 * Created by nan on 2019/5/24.
 * 生成mmu和工序
 * http://192.168.26.161:8080/api/products/configurable/133829/skuAttributes?_dc=1558693718328&page=1&start=0&limit=25//获取Sku属性
 * http://192.168.26.112:8080/api/products/134541/material//sku产品对应的smu物料
 * http://192.168.26.112:8082/qris-eds/api/eds/materials/生成mmu
 * http://192.168.26.112:8082/qris-eds/api/eds/processrouting//生成工序
 */
Ext.onReady(function () {
    var configurableProductId = JSGetQueryString('configurableProductId');
    var page = Ext.create('Ext.container.Viewport', {
        layout: 'fit'
    });
    var mmtId = JSGetQueryString('mmtId');
    var controller = Ext.create('CGP.mmaterialprocess.mbom.view.generatemmuandprocesss.controller.Controller',{
        mmtId: mmtId
    });
    var tab = Ext.create('Ext.tab.Panel', {
        tbar: [
            {
                xtype: 'button',
                text: i18n.getKey('确定生成'),
                handler: function (btn) {
                    controller.generateMMUAndProcess(btn, configurableProductId,mmtId);
                }
            }
        ]
    });
    var skuAttributeForm = Ext.create('CGP.mmaterialprocess.mbom.view.generatemmuandprocesss.view.SkuAttributeForm', {
        configurableProductId: configurableProductId
    });
    var PrintParamsFrom = Ext.create('CGP.mmaterialprocess.mbom.view.generatemmuandprocesss.view.PrintParamsFrom', {});
    var GenerateParamsFrom = Ext.create('CGP.mmaterialprocess.mbom.view.generatemmuandprocesss.view.GenerateParamsFrom', {});

    tab.add([skuAttributeForm, GenerateParamsFrom, PrintParamsFrom]);
    tab.setActiveTab(skuAttributeForm);
    page.add(tab);
})
