/**
 * @author xiu
 * @date 2023/12/19
 */
Ext.define('CGP.product.view.productcopy.view.SelectBomVersions', {
    extend: 'Ext.ux.form.ErrorStrickForm',
    alias: 'widget.select_bom_versions',
    autoScroll: true,
    defaults: {
        margin: '10 25 40 25',
        allowBlank: false,
    },
    layout: 'vbox',
    selectBom: function (bomId) {
        const me = this,
            bomConfigIds = me.getComponent('bomConfigIds');

        bomConfigIds.setValue({
            bom: bomId
        })
    },
    diyGetValue: function () {
        var me = this,
            result = [],
            items = me.items.items;
        items.forEach(item => {
            const value = item.diyGetValue ? item.diyGetValue() : item.getValue(),
                {bom} = value;
            if (typeof bom === 'object') {
                result = bom;
            } else {
                result.push(bom);
            }
        })
        return {
            bomConfigIds: Ext.Array.merge([], result)
        };
    },
    initComponent: function () {
        var me = this,
            {controller, params} = me,
            {
                productId,
                statusGather,
                bomConfigData,
                versionProductAttributeId
            } = params;

        me.items = [
            {
                xtype: 'checkboxgroup',
                name: 'bomConfigIds',
                itemId: 'bomConfigIds',
                layout: 'hbox',
                vertical: true,
                allowDecimals: true,
                margin: '20 20 0 20',
                fieldLabel: i18n.getKey('bom_配置'),
                defaults: {
                    margin: '0 40 0 20',
                },
                items: [],
            }
        ];

        me.callParent();
        me.on('show', function (comp) {
            // 获取productConfigId
            function getProductConfigId(productId) {
                const productConfigUrl = adminPath + `api/productConfigs/products/${productId}`,
                    data = controller.getQuery(productConfigUrl);
                return data['id'];
            }

            // 获取bom集合
            function getProductConfigBoms(versionedProductAttributeId, productConfigId) {
                const filter = Ext.JSON.encode([
                    {
                        name: 'productConfigId',
                        type: 'number',
                        value: productConfigId
                    },
                    {
                        name: 'versionedAttribute._id',
                        type: 'string',
                        value: versionedProductAttributeId
                    }
                ])
                const productConfigBomsUrl = adminPath + 'api/productConfigBoms' +
                    '?page=1' +
                    '&start=0' +
                    '&limit=1000' +
                    '&filter=' + filter;

                return controller.getQuery(productConfigBomsUrl);
            }

            // 获取最新bomId
            function getLaterBomsId(versionedProductAttributeId, productId) {
                const productConfigUrl = adminPath + `api/productConfigBoms/versioned/status?versionedAttributeId=${versionedProductAttributeId}&productId=${productId}`,
                    data = controller.getQuery(productConfigUrl);
                return data ? data['id'] : null;
            }

            const panel = comp.ownerCt,
                {isPreviousStep} = panel,
                copyProduct = panel.getComponent('copyProduct'),
                bomConfigIds = comp.getComponent('bomConfigIds'),
                value = copyProduct.diyGetValue(),
                {versionedProductAttributeId} = value,
                productConfigId = getProductConfigId(productId),
                laterBomsId = getLaterBomsId(versionProductAttributeId || versionedProductAttributeId, productId);

            if (!isPreviousStep) {
                // 存入全局变量
                me.params.bomConfigData = getProductConfigBoms(versionedProductAttributeId, productConfigId);

                // 清空bom
                bomConfigIds.removeAll();
                // 渲染bom
                me.params.bomConfigData?.forEach(item => {
                    const {configVersion, id, configValue, status} = item,
                        description = configValue ? `(${configValue})` : '',
                        statusText = statusGather[status];
                    bomConfigIds.add(
                        {
                            boxLabel: `版本${configVersion}<${id}>${description}${statusText}`,
                            name: 'bom',
                            inputValue: id,
                        },
                    )
                });
                // 选中最新bom
                laterBomsId && bomConfigIds.setValue({
                    bom: laterBomsId
                });
            }
        })
    }
})