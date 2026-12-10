package com.solractabmx.solraclab

import android.app.Activity
import android.os.Bundle
import android.graphics.Color
import android.content.Intent
import android.net.Uri
import android.view.Gravity
import android.widget.Button
import android.widget.LinearLayout
import android.widget.ScrollView
import android.widget.TextView
import androidx.core.view.ViewCompat
import androidx.core.view.WindowCompat
import androidx.core.view.WindowInsetsCompat

class MainActivity : Activity() {
    private val bg = Color.rgb(9, 13, 24)
    private val panel = Color.rgb(16, 24, 39)
    private val blue = Color.rgb(105, 166, 255)
    private val muted = Color.rgb(151, 166, 190)
    private fun dp(v: Int) = (v * resources.displayMetrics.density).toInt()

    override fun onCreate(savedInstanceState: Bundle?) {
        super.onCreate(savedInstanceState)
        window.statusBarColor = bg
        window.navigationBarColor = bg
        WindowCompat.setDecorFitsSystemWindows(window, false)
        showDashboard()
    }

    private fun label(value: String, size: Float, color: Int, bold: Boolean = false) =
        TextView(this).apply {
            text = value; textSize = size; setTextColor(color)
            if (bold) setTypeface(typeface, android.graphics.Typeface.BOLD)
        }

    private fun showDashboard() {
        val root = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setBackgroundColor(bg)
            setPadding(dp(20), dp(20), dp(20), dp(20))
        }
        ViewCompat.setOnApplyWindowInsetsListener(root) { view, insets ->
            val bars = insets.getInsets(WindowInsetsCompat.Type.systemBars())
            view.setPadding(dp(20) + bars.left, dp(20) + bars.top, dp(20) + bars.right, dp(20) + bars.bottom)
            insets
        }
        val scroll = ScrollView(this)
        val content = LinearLayout(this).apply { orientation = LinearLayout.VERTICAL }
        content.addView(label("SOLRACLAB / MOBILE", 11f, blue, true))
        content.addView(label("Centro de desarrollo", 27f, Color.WHITE, true).apply { setPadding(0, dp(8), 0, dp(5)) })
        content.addView(label("Tu ecosistema de proyectos, desde Android.", 14f, muted).apply { setPadding(0, 0, 0, dp(22)) })
        content.addView(card("SISTEMA INICIAL · VERSIÓN 0.3.0", "SolracLab 3D Engine ya está disponible en el panel web."))
        content.addView(label("ACCESOS PRINCIPALES", 11f, blue, true).apply { setPadding(0, dp(24), 0, dp(10)) })
        content.addView(actionCard("SolracLab 3D Engine", "Abrir el taller 3D para crear, importar y exportar modelos GLB", "https://solractabmx.github.io/SolracLab/3d/"))
        content.addView(actionCard("Panel web", "Abrir el dashboard de SolracLab", "https://solractabmx.github.io/SolracLab/"))
        content.addView(actionCard("GitHub", "Explorar repositorios públicos", "https://github.com/solractabmx"))
        content.addView(actionCard("Documentación", "Consultar instrucciones y novedades", "https://github.com/solractabmx/SolracLab"))
        content.addView(label("MÓDULOS", 11f, blue, true).apply { setPadding(0, dp(24), 0, dp(10)) })
        content.addView(card("Solrac AI", "Asistentes y herramientas inteligentes · Planificado"))
        content.addView(card("Solrac Build", "Compilaciones Debug y Release · Base inicial"))
        content.addView(card("Solrac 3D Engine", "Modelado avanzado, mallas y exportación GLB · v0.3.0"))
        content.addView(card("Solrac Cloud", "APIs y almacenamiento · Planificado"))
        content.addView(card("Solrac Store", "Distribución de aplicaciones · Planificado"))
        content.addView(label("SolracLab · solractabmx · 2026", 12f, muted).apply { gravity = Gravity.CENTER; setPadding(0, dp(28), 0, dp(10)) })
        scroll.addView(content)
        root.addView(scroll, LinearLayout.LayoutParams(-1, 0, 1f))
        setContentView(root)
    }

    private fun card(title: String, description: String): LinearLayout {
        val box = LinearLayout(this).apply {
            orientation = LinearLayout.VERTICAL
            setPadding(dp(15), dp(14), dp(15), dp(14))
            setBackgroundColor(panel)
        }
        box.addView(label(title, 16f, Color.WHITE, true))
        box.addView(label(description, 12f, muted).apply { setPadding(0, dp(5), 0, 0) })
        box.layoutParams = LinearLayout.LayoutParams(-1, -2).apply { bottomMargin = dp(9) }
        return box
    }

    private fun actionCard(title: String, description: String, url: String): LinearLayout {
        val box = card(title, description)
        box.addView(Button(this).apply {
            text = "Abrir"; setTextColor(Color.WHITE); setBackgroundColor(Color.rgb(38, 75, 125))
            setOnClickListener { if (title.contains("3D Engine")) { startActivity(Intent(this@MainActivity, EditorActivity::class.java)) } else { runCatching { startActivity(Intent(Intent.ACTION_VIEW, Uri.parse(url))) } } }
        })
        return box
    }
}
