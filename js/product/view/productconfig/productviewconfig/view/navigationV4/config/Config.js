/**
 * @author nan
 * @date 2025/8/18
 * @description TODO
 */
Ext.define('CGP.product.view.productconfig.productviewconfig.view.viewconfigv4.config.Config', {
    statics: {
        DynamicNavItemConfig: {
            navItemIndexExpression: {
                // com.qpp.cgp.domain.product.config.view.navigation.config.v4.MaterialViewTypesCollectionSource √
                // com.qpp.cgp.domain.product.config.view.navigation.config.v4.PageContentsCollectionSource √
                // com.qpp.cgp.domain.product.config.view.navigation.config.v4.SingleSBomNodesSource √
                // com.qpp.cgp.domain.product.config.view.navigation.config.v4.MixMaterialViewTypesSource √
                // com.qpp.cgp.domain.product.config.view.navigation.config.v4.SingleMaterialViewTypeSource √
                // com.qpp.cgp.domain.product.config.view.navigation.config.v4.MaterialViewTypeSequence  √
                clazz: 'com.qpp.cgp.domain.product.config.view.navigation.config.v4.CollectionSource',
                source: {
                    sbomNodeId: null,
                    mvtSequence: [{
                        mvtCode: '',
                        materialPath: '',
                        index: 1
                    }]
                },
                source: {
                    arrangement: 'alternating',//sequence alternating,
                    sequence: [
                        {
                            mvtCode: 'mvtCode',
                            materialPath: '',
                            pcFilter: {
                                expression: {},
                                from: '',
                                to: '',
                                fromExpression: {},
                                toExpression: {}
                            },
                            index: 1,
                        }
                    ]
                }

            },
            imagePathExpression: {},
            displayNameKeysExpression: {},
            displayNameExpression: {},
            runByGroup: true,

            displayNameGroupExpression: {},
            isSameDisplayNameKey: true,
            imagePath: 'xxx',
            targetIndexExpression: {},
            indexUseSequence: true,
            targetCollectionSource: {},


        }
    }
})
