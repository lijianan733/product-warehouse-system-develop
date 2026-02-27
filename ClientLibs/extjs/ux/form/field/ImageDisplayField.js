/**
 * @Description:展示图片的组件,重写图片组件
 * @author nan
 * @date 2022/11/24
 */
Ext.define('Ext.ux.form.ImageDisplayField', {
    extend: 'Ext.Component',
    alias: 'widget.imagedisplayfield',
    autoEl: {
        //图片还未加载时的显示内容
        tag: 'div',
        cls: 'imgLoading',
    },
    style: 'cursor: pointer',
    width: 100,
    height: 100,
    imgCls: 'imgAutoSize',
    baseCls: Ext.baseCSSPrefix + 'img',
    src: '',
    alt: '',
    title: '',
    imageViewer: null,
    allowReView: true,//是否允许放大图片进行查看
    getElConfig: function () {
        var me = this,
            config = me.callParent(),
            glyphFontFamily = Ext._glyphFontFamily,
            glyph = me.glyph,
            img, glyphParts;
        if (me.autoEl == 'img') {
            img = config;
        } else if (me.glyph) {
            if (typeof glyph === 'string') {
                glyphParts = glyph.split('@');
                glyph = glyphParts[0];
                glyphFontFamily = glyphParts[1];
            }
            config.html = '&#' + glyph + ';';
            if (glyphFontFamily) {
                config.style = 'font-family:' + glyphFontFamily;
            }
        } else {
            config.cn = [img = {
                tag: 'img',
                id: me.id + '-img'
            }];
        }
        if (img) {
            if (me.imgCls) {
                img.cls = (img.cls ? img.cls + ' ' : '') + me.imgCls;
            }
        }
        if (me.alt) {
            (img || config).alt = me.alt;
        }
        if (me.title) {
            (img || config).title = me.title;
        }
        return config;
    },
    onRender: function () {
        var me = this,
            el;

        me.callParent(arguments);

        el = me.el;
        me.imgEl = (me.autoEl == 'img') ? el : el.getById(me.id + '-img');
    },
    onDestroy: function () {
        Ext.destroy(this.imgEl);
        this.imgEl = null;
        this.callParent();
    },
    /**
     * 如果改变了src
     * @param src
     */
    setSrc: function (src) {
        var me = this,
            imgEl = me.imgEl;
        me.src = src;
        if (imgEl) {
            imgEl.dom.src = src || Ext.BLANK_IMAGE_URL;
        }
        if (me.imageViewer && me.imageViewer.viewer && me.imageViewer.viewer.image) {
            me.imageViewer.viewer.image.src = src;
            //重新设置渲染标识,使之重新计算图片信息
            me.imageViewer.viewer.viewed = false;
            me.imageViewer.viewer.isShown = false;
            me.imageViewer.viewer.ready = false;
        }
    },
    initComponent: function () {
        var me = this;
        me.on('afterrender', function (field) {
            var imgDom = field.el.query('img')[0];
            field.setSrc(me.src);

            imgDom.addEventListener('load', function () {
                field.el.dom.style.backgroundImage = 'url()';
            });

            imgDom.addEventListener('error', function () {
                imgDom.style.position = 'inherit';
                field.el.dom.style.backgroundImage = 'url()';
                //价载失败就显示失败的图片
                field.setSrc(path + 'ClientLibs/extjs/resources/themes/images/ux/img_failure.jpg?' + new Date().getTime());

            });

            if (me.allowReView) {
                me.imageViewer = Ext.create('Ext.ux.window.ImageViewer', {
                    imageSrc: me.src,
                    actionItem: field.el.dom.id,
                    winConfig: {
                        title: me.title
                    },
                    viewerConfig: null,
                });
            }
        });
        me.callParent(arguments);
    }
})
