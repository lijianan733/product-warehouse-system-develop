/**
 * @author xiu
 * @date 2023/7/11
 */
Ext.define('CGP.pcfilterstrategy.store.PcfilterstrategyStore', {
    extend: 'Ext.data.Store',
    model: 'CGP.pcfilterstrategy.model.PcfilterstrategyModel',
    pageSize: 25,
    autoLoad: true,
    remoteSort: false,
    proxy: {
        type: 'uxrest',
        url: adminPath + 'api/pageContentViews',
        reader: {
            type: 'json',
            root: 'data.content'
        }
    },
    constructor: function (config) {
        var me = this;
        if (config && config.params) {
            me.proxy.extraParams = config.params;
        }
        me.callParent(arguments);
    }
    /*proxy: {
        type: 'memory',
    },
    data: [
        {
            _id: '1',
            clazz: 'clazz',
            relatedId: '234',
            type: 'GLOBAL',
            description: 'description',
            name: 'Composing',
            isInclude: true,
            filters: [
                {
                    tags: ['123', '2414', '12'],
                    effectType: '3',
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.LayerFilter'
                },
                {
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.DisplayObjectFilter'
                },
                {
                    tags: ['123', '2414', '12'],
                    effectType: '1',
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.LayerFilter'
                }
            ]
        },
        {
            _id: '2',
            clazz: 'clazz',
            relatedId: '234',
            type: 'GLOBAL',
            description: 'description',
            name: 'Builder',
            isInclude: false,
            filters: [
                {
                    tags: ['123', '2414', '12'],
                    effectType: '3',
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.LayerFilter'
                },
                {
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.DisplayObjectFilter'
                },
                {
                    tags: ['123', '2414', '12'],
                    effectType: '1',
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.LayerFilter'
                }
            ]
        },
        {
            _id: '3',
            clazz: 'clazz',
            relatedId: '234',
            type: 'GLOBAL',
            description: 'description',
            name: 'Preview',
            isInclude: true,
            filters: [
                {
                    tags: ["bg", "img"],
                    effectType: '3',
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.LayerFilter'
                },
                {
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.DisplayObjectFilter'
                },
                {
                    tags: ['123', '2414', '12'],
                    effectType: '1',
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.LayerFilter'
                },
                {
                    tags: ['123', '2414', '12'],
                    effectType: '1',
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.LayerFilter'
                },
                {
                    tags: ['123', '2414', '12'],
                    effectType: '1',
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.LayerFilter'
                },
                {
                    tags: ['123', '2414', '12'],
                    effectType: '1',
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.LayerFilter'
                },
                {
                    tags: ['123', '2414', '12'],
                    effectType: '1',
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.LayerFilter'
                },
                {
                    tags: ['123', '2414', '12'],
                    effectType: '1',
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.LayerFilter'
                },
                {
                    tags: ['123', '2414', '12'],
                    effectType: '1',
                    clazz: 'com.qpp.cgp.domain.bom.runtime.view.LayerFilter'
                }
            ]
        }
    ]*/
})