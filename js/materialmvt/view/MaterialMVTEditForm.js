/**
 * @Description:
 * @author nan
 * @date 2024/2/26
 */
Ext.define('CGP.materialmvt.view.MaterialMVTEditForm', {
    extend: 'CGP.common.commoncomp.EditForm',
    alias: 'widget.materialmvt_eidtform',
    i18nblock: i18n.getKey('materialmvt'),
    block: 'materialmvt',
    gridPage: 'main.html',
    constructor: function (config) {
        var me = this;
        var businessTypeStore = Ext.create('CGP.businesstype.store.BusinessTypeStore');
        var PCResourceLibraryStore = Ext.create('CGP.pcresourcelibrary.store.PCResourceLibraryStore');
        var defaultResource = Ext.create('Ext.data.Store', {
            model: 'CGP.pcresourcelibrary.model.PCResourceItemModel',
            data: [],
            proxy: {
                type: 'memory'
            }
        });
        config.formCfg = {
            model: 'CGP.commonresourcelibrary.model.CommonResourceLibraryModel',
            remoteCfg: false,
            layout: 'vbox',
            items: []
        };
        me.callParent(arguments)
    },
});