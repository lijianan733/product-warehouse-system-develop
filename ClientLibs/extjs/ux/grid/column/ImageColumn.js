/**
 * @Description: 图片显示的列
 * @author nan
 * @date 2022/9/19
 */
Ext.define('Ext.ux.grid.column.ImageColumn', {
    extend: 'Skirtle.grid.column.Component',
    alias: 'widget.imagecolumn',
    imageComponentConfig: null,
    buildUrl: function (value, metadata, record, row, col, store, gridView) {
        return imageServer + value;
    },
    buildPreUrl: function (value, metadata, record, row, col, store, gridView) {
        return imageServer + value;
    },
    buildTitle: function (value, metadata, record, row, col, store, gridView) {
        return i18n.getKey('image');
    },
    initComponent: function () {
        var me = this;
        me.renderer = function (value, metadata, record, row, col, store, gridView) {
            if (value) {
                metadata.tdAttr = 'data-qtip=查看图片';
                var imageSrc = me.buildUrl(value, metadata, record, row, col, store, gridView);
                var preUrl = me.buildPreUrl(value, metadata, record, row, col, store, gridView);
                var title = me.buildTitle(value, metadata, record, row, col, store, gridView);
                var cmp = Ext.widget('imagecomponent', Ext.Object.merge({
                    xtype: 'imagecomponent',
                    autoEl: {
                        //图片还未加载时的显示内容
                        tag: 'div',
                        cls: 'imgLoading',
                    },
                    style: 'cursor: pointer',
                    width: 100,
                    height: 100,
                    imgCls: 'imgAutoSize',
                }, me.imageComponentConfig));

                cmp.on('afterrender', function (field) {
                    var imgDom = field.el.query('img')[0];
                    field.setSrc(preUrl);
                    imgDom.addEventListener('load', function () {
                        if(field?.el?.dom){
                            field.el.dom.style.backgroundImage = 'url()';
                        }
                    })
                    if (imageSrc) {
                        Ext.create('Ext.ux.window.ImageViewer', {
                            imageSrc: imageSrc,
                            actionItem: field.el.dom.id,
                            winConfig: {
                                title: title
                            },
                            viewerConfig: null,
                        });
                    }

                });

                return cmp;
            }
        }
        me.callParent(arguments);
    }
})


