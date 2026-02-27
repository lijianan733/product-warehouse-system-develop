Ext.define('CGP.randomcardconfig.view.CreatePricePartConfig', {
    extend: 'Ext.panel.Panel',
    alias: 'widget.price_part_config',
    title: i18n.getKey('价格配置'),
    layout: 'fit',
    controller: null,
    initComponent: function () {
        var me = this,
            controller = me.controller,
            originData = controller.originData,
            id = JSGetQueryString('id'),
            productId = JSGetQueryString('productId'),
            designConfigId = JSGetQueryString('designConfigId'),
            attributeVersionId = JSGetQueryString('attributeVersionId') || '';

        me.items = [];
        me.callParent();
        me.on('beforeactivate', function () {
            var tabPanel = me.ownerCt,
                baseInfo = tabPanel.getComponent('baseInfo'),
                baseInfoForm = baseInfo.getComponent('form'),
                priceTypeComp = baseInfoForm.getComponent('priceType'),
                priceConfigByAttrWithPartIdComp = baseInfoForm.getComponent('priceConfigByAttrWithPartId'),
                materialCraftMappingsData = originData?.materialCraftMappings || [],
                filter = [
                    {
                        "name": "_id",
                        "type": "string",
                        'operator': 'exactMatch',
                        "value": id,
                    },
                ],
                filterData = controller.getFilteredValues(filter, materialCraftMappingsData)[0],
                craftPriceConfig = filterData?.craftPriceConfig,
                priceType = craftPriceConfig?.priceType || 'UNIT';

            if (!me.priceConfigId) {
                me.priceConfigId = craftPriceConfig?.priceConfigByAttrWithPartId;
            }

            if (!id) {
                JSShowNotification({type: 'info', title: '请先保存基础信息,完成创建!'})
                return false; // 阻止激活
            } else if (!me.priceConfigId) { // 当不存在配置Id时阻止点击
                JSShowNotification({type: 'info', title: '请先创建价格策略!'})

                controller.createPricePartConfigFn(attributeVersionId, function (strategyData) {
                    me.priceConfigId = strategyData['_id'];
                    priceTypeComp.setValue(priceType);
                    priceConfigByAttrWithPartIdComp.setValue(me.priceConfigId);

                    var getValue = baseInfo.getValue(),
                        result = baseInfo.getConvertDataFormat(getValue);
                    
                    controller.editMaterialCraftMappingsData(designConfigId, id, result, function (editData) {

                    }, false)

                    JSShowNotification({type: 'success', title: '创建完成,允许进入价格配置!'})
                })

                return false; // 阻止激活
            } else {
                if (!me.items.items.length) { //没有iframe的时候加
                    var url = path + "partials/productpartprice/main.html" +
                        "?productId=" + productId +
                        "&priceType=" + priceType +
                        "&priceConfigId=" + me.priceConfigId +
                        '&attributeVersionId=' + attributeVersionId;

                    me.add({
                        id: 'productCostingStrategy',
                        html: '<iframe id="tabs_iframe_imageSRC" src="' + url + '" width="100%" height="100%"></iframe>',
                        closable: false,//窗口不可关闭
                        refresh: false,
                    })

                    JSSetLoading(true);
                    setTimeout(item => {
                        JSSetLoading(false);
                    }, 1000)
                }

                return true;
            }
        });
    },
})